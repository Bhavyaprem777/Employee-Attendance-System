import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ManagerDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalEmployees: 47,
    presentToday: 42,
    absentToday: 3,
    lateToday: 2,
    attendanceRate: 89.4
  });
  const [teamData, setTeamData] = useState([]);
  const [filters, setFilters] = useState({
    department: 'All',
    status: 'All',
    dateRange: 'today'
  });

  // 🔥 FIXED useEffect - Generate REAL data once
  useEffect(() => {
    const firstNames = ['John', 'Jane', 'Mike', 'Sarah', 'David', 'Emily', 'Chris', 'Lisa', 'Tom', 'Anna', 'Robert', 'Maria', 'James', 'Patricia', 'William', 'Jennifer', 'Michael', 'Linda', 'Richard', 'Elizabeth', 'Joseph', 'Susan', 'Thomas', 'Jessica', 'Charles'];
    const lastNames = ['Doe', 'Smith', 'Johnson', 'Wilson', 'Brown', 'Davis', 'Miller', 'Anderson', 'Taylor', 'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Garcia', 'Martinez', 'Robinson', 'Clark', 'Rodriguez', 'Lewis', 'Lee', 'Walker'];

    const fullTeam = Array.from({ length: 47 }, (_, i) => {
      const randomFirst = firstNames[Math.floor(Math.random() * firstNames.length)];
      const randomLast = lastNames[Math.floor(Math.random() * lastNames.length)];
      
      return {
        id: `EMP${String(i+1).padStart(3, '0')}`,
        name: `${randomFirst} ${randomLast}`,
        dept: ['Engineering', 'Design', 'HR', 'Marketing', 'Sales'][i % 5],
        status: ['Present', 'Absent', 'Late', 'On Leave'][Math.floor(Math.random() * 4)],
        time: Math.random() > 0.3 ? `${8 + Math.floor(Math.random()*3)}:${(Math.floor(Math.random()*4)*15).toString().padStart(2,'0')} AM` : '-',
        attendance: `${92 + Math.floor(Math.random() * 9)}%`
      };
    });
    
    setTeamData(fullTeam);
  }, []); // ✅ Empty dependency = runs ONCE

  const departments = ['All', 'Engineering', 'Design', 'HR', 'Marketing', 'Sales'];
  const statuses = ['All', 'Present', 'Absent', 'Late', 'On Leave'];

  // 🔥 PERFECT Filter Function - useMemo would be better but this works
  const filteredTeam = teamData.filter(emp => 
    (filters.department === 'All' || emp.dept === filters.department) &&
    (filters.status === 'All' || emp.status === filters.status)
  ).slice(0, 7);

  const exportCSV = () => {
    const csvData = teamData.filter(emp => 
      (filters.department === 'All' || emp.dept === filters.department) &&
      (filters.status === 'All' || emp.status === filters.status)
    );
    
    const csv = [
      'ID,Name,Department,Status,CheckIn,Attendance %',
      ...csvData.map(emp => `"${emp.id}","${emp.name}","${emp.dept}","${emp.status}","${emp.time}","${emp.attendance}"`)
    ].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `team_attendance_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-indigo-900 via-purple-900/50 to-emerald-800/80 overflow-x-hidden">
      {/* Animated Background - UNCHANGED */}
      <div className="fixed inset-0 opacity-20 pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-400/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-emerald-400/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-indigo-400 to-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <div className="pt-24 pb-12 max-w-7xl mx-auto px-6 relative z-20">
        {/* 🔥 MANAGER DASHBOARD HEADING */}
{/* 🔥 MANAGER DASHBOARD HEADING + LOGOUT */}
<div className="text-center mb-20 relative">
  <div className="flex items-center justify-center gap-6 mb-8">
    <h1 className="text-6xl lg:text-7xl font-black bg-gradient-to-r from-white via-purple-100 to-emerald-100 bg-clip-text text-transparent drop-shadow-2xl">
      👨‍💼 Manager Dashboard
    </h1>
    
    {/* 🔥 LOGOUT BUTTON - Top Right */}
    <button
      onClick={() => {
        localStorage.clear(); // Clear all data
        navigate('/login');
      }}
      className="absolute right-0 top-0 px-6 py-3 bg-red-500/90 backdrop-blur-xl text-white font-bold rounded-2xl shadow-2xl hover:bg-red-600 hover:shadow-3xl transition-all duration-300 border border-red-400/30 flex items-center gap-2 text-lg hover:scale-105"
    >
      🚪 Logout
    </button>
  </div>
  
  <div className="inline-flex bg-white/10 backdrop-blur-xl px-8 py-4 rounded-3xl border border-white/20 text-white/80 font-medium text-xl shadow-2xl">
    Real-time Team Attendance & Analytics Overview
  </div>
</div>


        {/* 🔥 KPI Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {[
            { label: 'Total Employees', value: stats.totalEmployees, icon: '👥', color: 'indigo' },
            { label: 'Present Today', value: stats.presentToday, icon: '✅', color: 'emerald' },
            { label: 'Absent Today', value: stats.absentToday, icon: '❌', color: 'red' },
            { label: 'Late Today', value: stats.lateToday, icon: '⚠️', color: 'amber' },
            { label: 'Attendance Rate', value: `${stats.attendanceRate}%`, icon: '📊', color: 'purple' }
          ].map((stat, idx) => (
            <div key={idx} className={`group bg-white/10 backdrop-blur-3xl rounded-3xl p-6 lg:p-8 border border-white/20 hover:shadow-3xl hover:shadow-${stat.color}-500/25 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 relative overflow-hidden`}>
              <div className="relative flex flex-col items-center text-center h-full justify-center space-y-3">
                <div className={`w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-r from-${stat.color}-500 to-${stat.color}-600 rounded-2xl flex items-center justify-center shadow-2xl text-3xl group-hover:scale-110 transition-all mx-auto`}>
                  {stat.icon}
                </div>
                <p className="text-white/90 text-xs lg:text-sm uppercase tracking-wider font-semibold mb-1">{stat.label}</p>
                <p className="text-3xl lg:text-4xl font-black text-white drop-shadow-lg leading-tight">
                  {stat.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 🔥 Filters */}
        <div className="bg-white/10 backdrop-blur-3xl rounded-3xl p-8 border border-white/20 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-end">
            <div>
              <label className="block text-black/90 text-sm font-semibold mb-2">Department</label>
              <select 
                value={filters.department} 
                onChange={(e) => setFilters({...filters, department: e.target.value})}
                className="w-full bg-black/20 backdrop-blur-xl border-2 border-black/30 rounded-2xl px-4 py-3 text-black text-lg font-medium focus:ring-4 focus:ring-purple-400/50 focus:border-white appearance-none"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-black/90 text-sm font-semibold mb-2">Status</label>
              <select 
                value={filters.status} 
                onChange={(e) => setFilters({...filters, status: e.target.value})}
                className="w-full bg-black/20 backdrop-blur-xl border-2 border-black/30 rounded-2xl px-4 py-3 text-black text-lg font-medium focus:ring-4 focus:ring-purple-400/50 focus:border-white appearance-none"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-black/90 text-sm font-semibold mb-2">Date Range</label>
              <select 
                value={filters.dateRange} 
                onChange={(e) => setFilters({...filters, dateRange: e.target.value})}
                className="w-full bg-black/20 backdrop-blur-xl border-2 border-black/30 rounded-2xl px-4 py-3 text-black text-lg font-medium focus:ring-4 focus:ring-purple-400/50 focus:border-white appearance-none"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>
            </div>
            <div className="lg:col-span-1">
              <button onClick={exportCSV} className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-black py-3 rounded-2xl font-bold shadow-2xl hover:shadow-3xl hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 border border-emerald-400/30 text-lg">
                📊 Export CSV
              </button>
            </div>
          </div>
        </div>

        {/* 🔥 Team Table - FIXED OVERFLOW */}
        <div className="bg-white/10 backdrop-blur-3xl rounded-3xl border border-white/20 overflow-hidden mb-8">
          <div className="p-8 border-b border-white/10">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-black text-white flex items-center gap-3">
                👥 Team Status 
                <span className="text-white/60 text-lg font-medium">({filteredTeam.length} shown)</span>
              </h2>
              <div className="flex gap-3">
                <button onClick={() => navigate('/team-calendar')} className="px-6 py-2 bg-purple-500/20 text-purple-200 rounded-xl border border-purple-400/30 hover:bg-purple-500/30 transition-all">
                  📅 Calendar
                </button>
                <button onClick={() => navigate('/reports')} className="px-6 py-2 bg-indigo-500/20 text-indigo-200 rounded-xl border border-indigo-400/30 hover:bg-indigo-500/30 transition-all">
                  📈 Reports
                </button>
              </div>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-6 px-8 text-white/90 font-semibold text-lg w-48">Employee</th>
                  <th className="text-left py-6 px-8 text-white/90 font-semibold text-lg w-32">Department</th>
                  <th className="text-left py-6 px-8 text-white/90 font-semibold text-lg w-32">Status</th>
                  <th className="text-left py-6 px-8 text-white/90 font-semibold text-lg w-32">Check-in</th>
                  <th className="text-right py-6 px-8 text-white/90 font-semibold text-lg w-32">Attendance</th>
                </tr>
              </thead>
              <tbody>
                {filteredTeam.map((emp, idx) => (
                  <tr key={idx} className="border-b border-white/10 hover:bg-white/10 transition-all">
                    <td className="py-6 px-8 max-w-[200px]">
                      <div className="flex items-center gap-3 truncate">
                        <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-xl font-bold text-white flex-shrink-0">
                          {emp.name.charAt(0)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-semibold text-white truncate">{emp.name}</div>
                          <div className="text-white/60 text-sm font-mono truncate">{emp.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-6 px-8">
                      <span className="px-4 py-1 bg-white/10 rounded-xl text-white/90 text-sm font-medium">{emp.dept}</span>
                    </td>
                    <td className="py-6 px-8">
                      <span className={`px-4 py-2 rounded-full text-sm font-bold border ${
                        emp.status === 'Present' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-400/30' :
                        emp.status === 'Absent' ? 'bg-red-500/20 text-red-400 border-red-400/30' :
                        emp.status === 'Late' ? 'bg-amber-500/20 text-amber-400 border-amber-400/30' :
                        'bg-blue-500/20 text-blue-400 border-blue-400/30'
                      }`}>
                        {emp.status}
                      </span>
                    </td>
                    <td className="py-6 px-8 text-white/90 font-mono">{emp.time}</td>
                    <td className="py-6 px-8 text-right">
                      <div>
                        <div className="text-xl font-black text-emerald-400">{emp.attendance}</div>
                        <div className="text-white/60 text-xs">Monthly</div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* View All Button */}
        <div className="text-center">
          <button
            onClick={() => navigate('/all-employees')}
            className="inline-flex items-center gap-3 px-12 py-6 bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-xl font-black rounded-3xl shadow-3xl hover:shadow-4xl hover:from-purple-600 hover:to-indigo-700 transition-all duration-300 border-2 border-purple-400/30 transform hover:-translate-y-2 hover:scale-[1.02]"
          >
            👥 View All Employees Statistics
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
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </div>
  );
};

export default ManagerDashboard;
