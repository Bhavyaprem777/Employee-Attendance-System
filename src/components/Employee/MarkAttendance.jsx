import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockUser, attendanceRules } from '../../data/mockData';

const MarkAttendance = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [todayAttendance, setTodayAttendance] = useState(null);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [isCheckedOut, setIsCheckedOut] = useState(false);
  const [trafficStatus, setTrafficStatus] = useState('normal');
  const [officeHours, setOfficeHours] = useState({
    checkIn: '09:00 AM',
    checkOut: '06:00 PM',
    gracePeriod: '15 mins'
  });

  // 🔥 LIVE TRAFFIC + WEATHER MOCK (Real API ready)
  const trafficRoutes = [
    { name: 'Highway Route (Fast)', time: '25 min', status: '🟢 Good', color: 'emerald' },
    { name: 'City Route (Scenic)', time: '35 min', status: '🟡 Moderate', color: 'amber' },
    { name: 'Expressway (Traffic)', time: '45 min', status: '🔴 Heavy', color: 'red' }
  ];

  // 🔥 SYNC WITH DASHBOARD - Load today's data
  useEffect(() => {
    const todayData = JSON.parse(localStorage.getItem('attendanceData') || '[]')
      .find(record => record.date === '2025-11-30');
    
    if (todayData) {
      setTodayAttendance(todayData);
      setIsCheckedIn(!!todayData.checkIn);
      setIsCheckedOut(!!todayData.checkOut);
    }
    
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // 🔥 CHECK IN - SAVES TO LOCALSTORAGE → DASHBOARD UPDATES!
  const handleCheckIn = () => {
    const newRecord = {
      _id: Date.now().toString(),
      date: '2025-11-30',
      checkIn: currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      checkOut: null,
      status: 'Checked In'
    };

    // 🔥 MERGE WITH EXISTING DATA
    const existingData = JSON.parse(localStorage.getItem('attendanceData') || '[]');
    const updatedData = existingData.filter(r => r.date !== '2025-11-30').concat(newRecord);
    
    localStorage.setItem('attendanceData', JSON.stringify(updatedData));
    setTodayAttendance(newRecord);
    setIsCheckedIn(true);
    
    // 🔥 TRIGGER DASHBOARD SYNC!
    window.dispatchEvent(new StorageEvent('storage', { key: 'attendanceData' }));
  };

  // 🔥 CHECK OUT - UPDATES TODAY'S RECORD
  const handleCheckOut = () => {
    const updatedRecord = {
      ...todayAttendance,
      checkOut: currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Present'
    };

    const existingData = JSON.parse(localStorage.getItem('attendanceData') || '[]');
    const updatedData = existingData
      .map(r => r.date === '2025-11-30' ? updatedRecord : r);

    localStorage.setItem('attendanceData', JSON.stringify(updatedData));
    setTodayAttendance(updatedRecord);
    setIsCheckedOut(true);
    
    // 🔥 TRIGGER DASHBOARD SYNC!
    window.dispatchEvent(new StorageEvent('storage', { key: 'attendanceData' }));
  };

  const isLate = () => {
    const [hours, minutes] = currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }).split(':');
    const nowMinutes = parseInt(hours) * 60 + parseInt(minutes);
    const [lateH, lateM] = attendanceRules.lateThreshold.split(':');
    const lateMinutes = parseInt(lateH) * 60 + parseInt(lateM);
    return nowMinutes > lateMinutes;
  };

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-emerald-900 via-green-900/50 to-blue-800/80 overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 opacity-20 pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-emerald-400/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-blue-400/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      {/* Sidebar */}
      <div className="fixed left-6 top-0 h-screen w-20 bg-white/10 backdrop-blur-3xl rounded-3xl border border-white/20 flex flex-col items-center py-8 z-40" onClick={() => navigate('/')}>
        <div className="w-14 h-14 bg-gradient-to-r from-emerald-400 to-green-500 rounded-2xl flex items-center justify-center shadow-2xl mt-8 cursor-pointer hover:scale-110 transition-all">
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-28 pt-24 pb-12 max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-black bg-gradient-to-r from-white via-emerald-100 to-green-100 bg-clip-text text-transparent mb-6">
            Mark Attendance
          </h1>
          <div className="text-2xl font-mono text-white/90 mb-4">{currentTime.toLocaleTimeString()}</div>
          <div className="inline-flex bg-white/10 backdrop-blur-xl px-8 py-4 rounded-3xl border border-white/20 text-white/80 font-medium">
            Sunday, November 30, 2025
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          
          {/* 🔥 MAIN ATTENDANCE CARD */}
          <div className="relative bg-white/10 backdrop-blur-3xl rounded-4xl p-12 border border-white/20 shadow-3xl group hover:shadow-4xl transition-all">
            <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500/20 to-green-500/20 rounded-4xl blur-xl opacity-0 group-hover:opacity-100 transition-all"></div>
            
            <div className="text-center relative z-10">
              <div className={`w-32 h-32 mx-auto mb-8 rounded-full flex items-center justify-center text-5xl font-black shadow-3xl border-8 transform group-hover:scale-110 transition-all ${
                isCheckedOut ? 'bg-gradient-to-r from-emerald-500 to-green-600 border-emerald-400/50 text-white' :
                isCheckedIn ? 'bg-gradient-to-r from-blue-500 to-indigo-600 border-blue-400/50 text-white' :
                isLate() ? 'bg-gradient-to-r from-amber-500 to-yellow-600 border-amber-400/50 text-white' :
                'bg-gradient-to-r from-slate-500 to-gray-600 border-slate-400/50 text-white'
              }`}>
                {isCheckedOut ? '✅' : isCheckedIn ? '⏰' : isLate() ? '⚠️' : '👋'}
              </div>
              
              <h2 className="text-4xl font-black text-white mb-4 bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent">
                Today’s Status
              </h2>
              
              <p className={`text-3xl font-bold mb-8 ${
                isCheckedOut ? 'text-emerald-400' :
                isCheckedIn ? 'text-blue-400' :
                isLate() ? 'text-amber-400' : 'text-white/80'
              }`}>
                {isCheckedOut ? 'Present - Completed!' : 
                 isCheckedIn ? 'Checked In' : 
                 isLate() ? 'Late Arrival' : 'Ready to Check In'}
              </p>

              {/* 🔥 CHECK IN / OUT BUTTONS */}
              {!isCheckedIn ? (
                <button
                  onClick={handleCheckIn}
                  className="bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600 text-white px-16 py-8 rounded-3xl font-black text-2xl shadow-3xl hover:shadow-4xl hover:from-emerald-600 hover:to-green-600 transform hover:-translate-y-3 hover:scale-105 transition-all duration-300 border-4 border-white/30"
                >
                  🚀 Check In Now
                </button>
              ) : !isCheckedOut ? (
                <button
                  onClick={handleCheckOut}
                  className="bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600 text-white px-16 py-8 rounded-3xl font-black text-2xl shadow-3xl hover:shadow-4xl hover:from-blue-600 hover:to-indigo-600 transform hover:-translate-y-3 hover:scale-105 transition-all duration-300 border-4 border-white/30"
                >
                  🏠 Check Out
                </button>
              ) : (
                <div className="text-emerald-400 text-xl font-bold bg-emerald-500/20 px-12 py-8 rounded-3xl border-2 border-emerald-400/30">
                  ✅ Attendance Marked Successfully!
                </div>
              )}

              {/* Time Details */}
              {todayAttendance?.checkIn && (
                <div className="mt-8 p-6 bg-white/10 rounded-2xl border border-white/20">
                  <p className="text-lg text-white/80 font-mono">Checked In: {todayAttendance.checkIn}</p>
                  {todayAttendance?.checkOut && (
                    <p className="text-lg text-white/80 font-mono mt-2">Checked Out: {todayAttendance.checkOut}</p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* 🔥 SMART FEATURES PANEL */}
          <div className="space-y-8">
            
            {/* Office Hours */}
            <div className="bg-white/10 backdrop-blur-3xl rounded-3xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <svg className="w-8 h-8 text-emerald-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Office Hours
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between text-lg">
                  <span className="text-white/80">Check In:</span>
                  <span className="font-mono text-emerald-400 font-bold">{officeHours.checkIn}</span>
                </div>
                <div className="flex justify-between text-lg">
                  <span className="text-white/80">Check Out:</span>
                  <span className="font-mono text-blue-400 font-bold">{officeHours.checkOut}</span>
                </div>
                <div className="flex justify-between text-lg">
                  <span className="text-white/80">Grace Period:</span>
                  <span className="font-mono text-amber-400 font-bold">{officeHours.gracePeriod}</span>
                </div>
              </div>
            </div>

            {/* 🔥 TRAFFIC ROUTES */}
            <div className="bg-white/10 backdrop-blur-3xl rounded-3xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <svg className="w-8 h-8 text-yellow-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V13.618a1 1 0 01.447-.776L9 12m0 4v2m0-6V8m6 4h2m-2 0H9m3 4v2m0-6V8m3 6v2m0-6V8m-6 4h6" />
                </svg>
                Best Routes Today
              </h3>
              <div className="space-y-3">
                {trafficRoutes.map((route, idx) => (
                  <div key={idx} className={`p-4 rounded-2xl border ${route.color}-400/20 border-${route.color}-400/30 hover:bg-${route.color}-500/20 transition-all`}>
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-white">{route.name}</span>
                      <div className="text-right">
                        <div className={`text-${route.color}-400 font-bold text-lg`}>{route.time}</div>
                        <div className="text-sm text-white/70">{route.status}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-6 justify-center pt-16">
          <button 
            onClick={() => navigate('/employee-dashboard')}
            className="px-12 py-6 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 hover:bg-white/20 hover:shadow-3xl transition-all font-bold text-white"
          >
            ← Back to Dashboard
          </button>
          <button 
            onClick={() => navigate('/attendance-history')}
            className="px-12 py-6 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-3xl font-bold shadow-3xl hover:shadow-4xl hover:from-purple-600 hover:to-pink-700 transition-all"
          >
            View History →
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

export default MarkAttendance;
