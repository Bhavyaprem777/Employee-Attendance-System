import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
//import { mockUser, mockAttendance, recentAttendance } from '../../data/mockData'; 

const AttendanceHistory = () => {
  const navigate = useNavigate();
  const [timeRange, setTimeRange] = useState('month'); // month, lastMonth, 3months, 6months, year
  const [filteredData, setFilteredData] = useState([]);
  const [stats, setStats] = useState({});
  const [monthlyStats, setMonthlyStats] = useState([]); 

  // 🔥 Generate exact 30-day month data (26 working + 4 holidays)
  const generateMonthData = (yearMonth, presentCount, absentCount, lateCount) => {
    const [year, monthNum] = yearMonth.split('-');
    const monthNames = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    const monthShort = monthNames[parseInt(monthNum) - 1];

    const days = [];
    let presentLeft = presentCount, absentLeft = absentCount, lateLeft = lateCount;
    // Calculate how many non-Present days are left for Holidays
    const totalWorkingDays = presentCount + absentCount + lateCount;
    let holidayLeft = 30 - totalWorkingDays; 

    for (let i = 1; i <= 30; i++) {
      let status = 'Holiday';
      // Prioritize Absent, then Late, then Present, fill remaining with Holiday
      if (absentLeft > 0) { status = 'Absent'; absentLeft--; }
      else if (lateLeft > 0) { status = 'Late'; lateLeft--; }
      else if (presentLeft > 0) { status = 'Present'; presentLeft--; }
      else if (holidayLeft > 0) { status = 'Holiday'; holidayLeft--; }

      days.push({
        _id: `${monthShort}${i}`,
        date: `${year}-${monthNum.padStart(2, '0')}-${i.toString().padStart(2, '0')}`,
        checkIn: status === 'Present' ? '09:00 AM' : (status === 'Late' ? '09:15 AM' : null),
        checkOut: (status === 'Present' || status === 'Late') ? '06:00 PM' : null,
        status
      });
    }
    return days;
  };

  // 🔥 FIXED MOCK DATA: Ensured 30 days are generated for each month
  const fullYearData = [
    // Nov: 22P, 3A, 2L, 3H (Total 30)
    ...generateMonthData('2025-11', 22, 3, 2), 
    // Oct: 23P, 2A, 1L, 4H (Total 30)
    ...generateMonthData('2025-10', 23, 2, 1), 
    // Sep: 24P, 1A, 1L, 4H (Total 30)
    ...generateMonthData('2025-09', 24, 1, 1), 
  ];


  // 🔥 FILTER BY TIME RANGE
  const filterDataByRange = (range) => {
    const now = new Date('2025-11-30T23:59:59'); 
    let startDate;

    switch (range) {
      case 'month': startDate = new Date('2025-11-01T00:00:00'); break;
      case 'lastMonth': startDate = new Date('2025-10-01T00:00:00'); break;
      case '3months': startDate = new Date('2025-09-01T00:00:00'); break; 
      case '6months': startDate = new Date('2025-06-01T00:00:00'); break;
      case 'year': startDate = new Date('2025-01-01T00:00:00'); break;
      default: startDate = new Date('2025-11-01T00:00:00');
    }

    if (['3months', '6months', 'year'].includes(range)) {
      // CONSOLIDATED MONTHLY VIEW
      const monthGroups = {};
      fullYearData.forEach(record => {
        const recordDate = new Date(record.date);
        if (recordDate >= startDate && recordDate <= now) {
          const monthKey = record.date.substring(0, 7); 
          if (!monthGroups[monthKey]) {
            monthGroups[monthKey] = { present: 0, absent: 0, late: 0, holiday: 0, total: 0 };
          }
          monthGroups[monthKey][record.status.toLowerCase()]++;
          monthGroups[monthKey].total++; 
        }
      });

      const monthlyData = Object.entries(monthGroups)
        .map(([month, data]) => ({
          month: month.split('-')[1], 
          year: month.split('-')[0],
          ...data,
          presentRate: data.total > 0 ? ((data.present / data.total) * 100).toFixed(1) : 0
        }))
        .sort((a, b) => new Date(b.year, b.month - 1) - new Date(a.year, a.month - 1));

      setMonthlyStats(monthlyData);

      // Calculate overall stats for the selected multi-month range
      const totalPresent = monthlyData.reduce((sum, m) => sum + m.present, 0);
      const totalAbsent = monthlyData.reduce((sum, m) => sum + m.absent, 0);
      const totalLate = monthlyData.reduce((sum, m) => sum + m.late, 0);
      const totalHoliday = monthlyData.reduce((sum, m) => sum + m.holiday, 0);
      const totalDays = monthlyData.reduce((sum, m) => sum + m.total, 0);

      setStats({
        present: totalPresent,
        absent: totalAbsent,
        late: totalLate,
        holiday: totalHoliday, // Include holiday
        total: totalDays,
        presentRate: totalDays > 0 ? ((totalPresent / totalDays) * 100).toFixed(1) : 0,
        attendanceScore: totalDays > 0 ? Math.round((totalPresent / totalDays) * 100) : 0
      });
      setFilteredData([]); 
    } else {
      // DAILY VIEW for single months
      const filtered = fullYearData.filter(record => {
        const recordDate = new Date(record.date);
        return recordDate >= startDate && recordDate <= now;
      }).sort((a, b) => new Date(b.date) - new Date(a.date));

      setFilteredData(filtered);
      setMonthlyStats([]);
      calculateStats(filtered);
    }
  };

  // 🔥 CALCULATE STATS (updated to include holiday)
  const calculateStats = (data) => {
    const present = data.filter(r => r.status === 'Present').length;
    const absent = data.filter(r => r.status === 'Absent').length;
    const late = data.filter(r => r.status === 'Late').length;
    const holiday = data.filter(r => r.status === 'Holiday').length;
    const total = data.length;

    setStats({
      present, absent, late, holiday, total,
      presentRate: total > 0 ? ((present / total) * 100).toFixed(1) : 0,
      attendanceScore: total > 0 ? Math.round((present / total) * 100) : 0
    });
  };

  // CSV EXPORT (enhanced for monthly data)
  const exportToCSV = () => {
    let csvContent;
    if (monthlyStats.length > 0) {
      // Monthly CSV
      csvContent = [
        'Month,Present,Absent,Late,Holiday,Total,Rate%',
        ...monthlyStats.map(m =>
          `${m.month}/${m.year},${m.present},${m.absent},${m.late},${m.holiday},${m.total},${m.presentRate}%`
        )
      ].join('\n');
    } else {
      // Daily CSV
      const headers = ['Date,Check In,Check Out,Status'];
      csvContent = [
        headers.join(','),
        ...filteredData.map(r => `${r.date},${r.checkIn || ''},${r.checkOut || ''},${r.status}`)
      ].join('\n');
    }

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance_${timeRange}_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

 useEffect(() => {
  filterDataByRange(timeRange);
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [timeRange]);

  // === PIE CHART CALCULATION START ===
  const radius = 45;
  const circumference = 2 * Math.PI * radius;

  // Calculate percentages
  const presentPercentage = stats.total > 0 ? (stats.present / stats.total) : 0;
  const absentPercentage = stats.total > 0 ? (stats.absent / stats.total) : 0;
  const latePercentage = stats.total > 0 ? (stats.late / stats.total) : 0;
  const holidayPercentage = stats.total > 0 ? (stats.holiday / stats.total) : 0;

  // Calculate cumulative offsets
  const presentOffset = 0; // Starts at the top
  const absentOffset = -(circumference * presentPercentage); // Starts after Present
  const lateOffset = -(circumference * (presentPercentage + absentPercentage)); // Starts after Absent
  const holidayOffset = -(circumference * (presentPercentage + absentPercentage + latePercentage)); // Starts after Late
  // === PIE CHART CALCULATION END ===


  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-purple-900 via-indigo-900/50 to-emerald-800/80 overflow-x-hidden">
      {/* Background Particles */}
      <div className="fixed inset-0 opacity-20 pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-400/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-emerald-400/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      {/* Sidebar */}
      <div className="fixed left-6 top-0 h-screen w-20 bg-white/10 backdrop-blur-3xl rounded-3xl border border-white/20 flex flex-col items-center py-8 z-40" onClick={() => navigate('/')}>
        <div className="w-14 h-14 bg-gradient-to-r from-purple-400 to-indigo-500 rounded-2xl flex items-center justify-center shadow-2xl mt-8 cursor-pointer hover:scale-110 transition-all">
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-28 pt-24 pb-12 max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-black bg-gradient-to-r from-white via-purple-100 to-emerald-100 bg-clip-text text-transparent mb-6">
            Attendance History
          </h1>
          <div className="inline-flex bg-white/10 backdrop-blur-xl px-8 py-4 rounded-3xl border border-white/20 text-white/80 font-medium text-xl">
            {timeRange.charAt(0).toUpperCase() + timeRange.slice(1)} View
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* 🔥 STATS CARDS */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
              {[
                { label: 'Present', value: stats.present, color: 'emerald', icon: '✅' },
                { label: 'Absent', value: stats.absent, color: 'red', icon: '❌' },
                { label: 'Late', value: stats.late, color: 'amber', icon: '⚠️' },
                { label: 'Total Days', value: stats.total, color: 'blue', icon: '📅' },
                { label: 'Attendance %', value: `${stats.presentRate}%`, color: 'purple', icon: '⭐' },
                { label: 'Score', value: stats.attendanceScore, color: 'indigo', icon: '🏆' }
              ].map((stat, idx) => (
                <div key={idx} className={`bg-white/10 backdrop-blur-3xl rounded-3xl p-6 border border-${stat.color}-400/20 hover:shadow-3xl transition-all group`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/70 text-sm uppercase tracking-wider mb-2">{stat.label}</p>
                      <p className={`text-3xl font-black bg-gradient-to-r from-${stat.color}-400 to-${stat.color}-300 bg-clip-text text-transparent`}>
                        {stat.value}
                      </p>
                    </div>
                    <div className={`w-12 h-12 bg-gradient-to-r from-${stat.color}-500 to-${stat.color}-600 rounded-2xl flex items-center justify-center shadow-2xl text-white text-xl`}>
                      {stat.icon}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 🔥 TIME RANGE SELECTOR */}
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-3xl rounded-3xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6">Select Period</h3>
              {['month', 'lastMonth', '3months', '6months', 'year'].map(period => (
                <button
                  key={period}
                  onClick={() => setTimeRange(period)}
                  className={`w-full p-4 rounded-2xl border-2 transition-all mb-3 text-left ${
                    timeRange === period
                      ? 'bg-gradient-to-r from-purple-500 to-emerald-500 border-purple-400 text-white shadow-2xl shadow-purple-500/25'
                      : 'border-white/30 hover:border-white/50 hover:bg-white/10'
                  }`}
                >
                  {period === 'month' && '📅 This Month (Nov 2025)'}
                  {period === 'lastMonth' && '📅 Last 2 Months (Nov 2025 & Oct 2025)'}
                  {period === '3months' && '📏 3 Months'}
                  {period === '6months' && '📏 6 Months'}
                  {period === 'year' && '📈 Full Year 2025'}
                </button>
              ))}
            </div>

            {/* 🔥 EXPORT BUTTON */}
            <button
              onClick={exportToCSV}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-3xl font-bold shadow-3xl hover:shadow-4xl hover:from-green-600 hover:to-emerald-700 transition-all border-2 border-green-400/30"
            >
              📊 Download CSV Report
            </button>
          </div>
        </div>

        {/* 🔥 CORRECTED PIE CHART - Including Holiday segment */}
        <div className="mb-12 p-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/20">
          <h3 className="text-3xl font-black text-white mb-8 bg-gradient-to-r from-white to-purple-100 bg-clip-text text-transparent text-center">
            📊 Attendance Distribution
          </h3>
          <div className="flex flex-col lg:flex-row gap-12 items-center justify-center">
            <div className="relative w-80 h-80 lg:w-96 lg:h-96 mx-auto">
              {/* Added -rotate-90 class to start drawing from the top */}
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90"> 
                
                {/* Background ring (Total circle track) */}
                <circle
                  cx="50" cy="50" r={radius} fill="none"
                  stroke="#1f2937" strokeWidth="10" opacity="0.15"
                />

                {/* HOLIDAY segment (First to draw, so it sits in the 'remaining' space if others don't cover 100%) 
                    NOTE: We place this first so it fills the remaining stroke, 
                    but we use the calculated offset to place it correctly after Late.
                */}
                {holidayPercentage > 0 && (
                  <circle
                    cx="50" cy="50" r={radius} fill="none"
                    stroke="#3B82F6" strokeWidth="10" strokeLinecap="round"
                    strokeDasharray={`${circumference * holidayPercentage} ${circumference}`}
                    strokeDashoffset={holidayOffset}
                    className="transition-all duration-1500 ease-in-out delay-900"
                  />
                )}

                {/* LATE segment */}
                {latePercentage > 0 && (
                  <circle
                    cx="50" cy="50" r={radius} fill="none"
                    stroke="#F59E0B" strokeWidth="10" strokeLinecap="round"
                    strokeDasharray={`${circumference * latePercentage} ${circumference}`}
                    strokeDashoffset={lateOffset}
                    className="transition-all duration-1500 ease-in-out delay-600"
                  />
                )}

                {/* ABSENT segment */}
                {absentPercentage > 0 && (
                  <circle
                    cx="50" cy="50" r={radius} fill="none"
                    stroke="#EF4444" strokeWidth="10" strokeLinecap="round"
                    strokeDasharray={`${circumference * absentPercentage} ${circumference}`}
                    strokeDashoffset={absentOffset}
                    className="transition-all duration-1500 ease-in-out delay-300"
                  />
                )}
                
                {/* PRESENT segment (Last to draw, typically the primary metric) */}
                {presentPercentage > 0 && (
                  <circle
                    cx="50" cy="50" r={radius} fill="none"
                    stroke="#10B981" strokeWidth="10" strokeLinecap="round"
                    strokeDasharray={`${circumference * presentPercentage} ${circumference}`}
                    strokeDashoffset={presentOffset} 
                    className="transition-all duration-1500 ease-in-out"
                  />
                )}

              </svg>

              {/* Center Text (Rotate back to normal) */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-4xl lg:text-5xl font-black text-white drop-shadow-2xl">
                  {stats.presentRate || 0}%
                </div>
                <div className="text-white/70 text-base font-medium mt-1">Attendance Rate</div>
              </div>
            </div>

            {/* Legend - Added Holiday */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur rounded-2xl border border-white/20">
                <div className="w-5 h-5 bg-emerald-400 rounded-full"></div>
                <span className="text-white font-bold">Present: {stats.present || 0}</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur rounded-2xl border border-white/20">
                <div className="w-5 h-5 bg-red-400 rounded-full"></div>
                <span className="text-white font-bold">Absent: {stats.absent || 0}</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur rounded-2xl border border-white/20">
                <div className="w-5 h-5 bg-amber-400 rounded-full"></div>
                <span className="text-white font-bold">Late: {stats.late || 0}</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur rounded-2xl border border-white/20">
                <div className="w-5 h-5 bg-blue-400 rounded-full"></div>
                <span className="text-white font-bold">Holiday: {stats.holiday || 0}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ENHANCED TABLE SECTION */}
        {monthlyStats.length > 0 ? (
          // MONTHLY CONSOLIDATED TABLE
          <div className="bg-white/10 backdrop-blur-3xl rounded-3xl p-8 border border-white/20">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-black text-white bg-gradient-to-r from-white to-purple-100 bg-clip-text text-transparent">
                📅 {monthlyStats.length} Months Summary
              </h2>
              <span className="text-sm text-white/60 font-mono">
                Updated: {new Date().toLocaleDateString()}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="text-left py-4 pr-4 text-white/80 font-semibold">Month</th>
                    <th className="text-left py-4 pr-4 text-white/80 font-semibold">Present</th>
                    <th className="text-left py-4 pr-4 text-white/80 font-semibold">Absent</th>
                    <th className="text-left py-4 pr-4 text-white/80 font-semibold">Late</th>
                    <th className="text-left py-4 pr-4 text-white/80 font-semibold">Holiday</th>
                    <th className="text-left py-4 text-white/80 font-semibold">Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyStats.map((month, index) => (
                    <tr key={index} className="border-b border-white/10 hover:bg-white/10 transition-all last:border-b-0">
                      <td className="py-4 pr-4 text-white/90 font-bold">
                        {month.month}/{month.year}
                      </td>
                      <td className="py-4 pr-4 text-emerald-400 font-mono font-bold">{month.present}</td>
                      <td className="py-4 pr-4 text-red-400 font-mono font-bold">{month.absent}</td>
                      <td className="py-4 pr-4 text-amber-400 font-mono font-bold">{month.late}</td>
                      <td className="py-4 pr-4 text-blue-400 font-mono font-bold">{month.holiday}</td>
                      <td>
                        <span className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-full text-sm font-bold border border-purple-400/30">
                          {month.presentRate}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          // ORIGINAL DAILY TABLE (for single month views)
          <div className="bg-white/10 backdrop-blur-3xl rounded-3xl p-8 border border-white/20">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-black text-white bg-gradient-to-r from-white to-purple-100 bg-clip-text text-transparent">
                {filteredData.length} Records Found
              </h2>
              <span className="text-sm text-white/60 font-mono">
                Updated: {new Date().toLocaleDateString()}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="text-left py-4 pr-4 text-white/80 font-semibold">Date</th>
                    <th className="text-left py-4 pr-4 text-white/80 font-semibold">Check In</th>
                    <th className="text-left py-4 pr-4 text-white/80 font-semibold">Check Out</th>
                    <th className="text-left py-4 text-white/80 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((record, index) => (
                    <tr key={record._id || record.date || index} className="border-b border-white/10 hover:bg-white/10 transition-all last:border-b-0">
                      <td className="py-4 pr-4 text-white/90 font-medium">{record.date}</td>
                      <td className="py-4 pr-4 text-white/80 font-mono">{record.checkIn || '-'}</td>
                      <td className="py-4 pr-4 text-white/80 font-mono">{record.checkOut || '-'}</td>
                      <td>
                        <span className={`px-4 py-2 rounded-full text-sm font-bold border ${
                          record.status === 'Present' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-400/30' :
                            record.status === 'Absent' ? 'bg-red-500/20 text-red-400 border-red-400/30' :
                              record.status === 'Late' ? 'bg-amber-500/20 text-amber-400 border-amber-400/30' :
                                record.status === 'Holiday' ? 'bg-blue-500/20 text-blue-400 border-blue-400/30' :
                                  'bg-gray-500/20 text-gray-400 border-gray-400/30'
                          }`}>
                          {record.status || 'Pending'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="flex gap-6 justify-center pt-16">
          <button onClick={() => navigate('/employee-dashboard')} className="px-12 py-6 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 hover:bg-white/20 hover:shadow-3xl transition-all font-bold text-white">
            ← Back to Dashboard
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
      `}</style>
    </div>
  );
};

export default AttendanceHistory;
