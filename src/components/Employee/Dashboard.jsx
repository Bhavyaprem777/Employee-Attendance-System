import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockUser, mockStats, recentAttendance } from '../../data/mockData';

const EmployeeDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(mockUser);
  const [todayAttendance, setTodayAttendance] = useState(null);
  const [attendanceData, setAttendanceData] = useState([]); // Initialize as empty array
  const [time, setTime] = useState(new Date());

  // 🔥 PERFECT SYNC FUNCTIONS - FIXED!
  const loadAttendanceData = () => {
    const savedData = localStorage.getItem('attendanceData');
    let fullData = [...recentAttendance]; // ✅ START WITH FULL MOCK DATA

    if (savedData) {
      const localData = JSON.parse(savedData);
      // ✅ MERGE: Keep mock data + add today's live data
      fullData = [...recentAttendance, ...localData.filter(record =>
        !recentAttendance.some(mock => mock.date === record.date)
      )];
    }
    
    // Sort to show newest first, then limit to the last 15 records
    const sortedData = fullData.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 15);

    setAttendanceData(sortedData); 
    const today = sortedData.find(a => a.date === '2025-11-30'); // Find today's date if available
    setTodayAttendance(today);
  };


  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) navigate('/');
    
    // NOTE: If you need to set the user state based on local storage, uncomment the line below:
    // setUser(storedUser ? JSON.parse(storedUser) : mockUser);
    
    loadAttendanceData();
    
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, [navigate]);

  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'attendanceData') {
        loadAttendanceData();
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // --- NEW FUNCTION: PROFILE NAVIGATION ---
  const handleViewProfile = () => {
    navigate('/profile');
  };
  // --- END NEW FUNCTION ---

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-indigo-900 via-purple-900/50 to-pink-800/80 overflow-x-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 opacity-30 pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-400/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-yellow-400/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-80 w-72 h-72 bg-pink-400/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Enhanced Sidebar (Profile icon updated) */}
      <div className="fixed left-6 top-0 h-screen w-20 bg-white/5 backdrop-blur-3xl rounded-3xl border border-white/20 flex flex-col items-center py-8 shadow-2xl hover:shadow-3xl transition-all duration-500 z-40">
        <div className="w-14 h-14 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 rounded-2xl flex items-center justify-center shadow-2xl border-2 border-white/30 hover:scale-110 transition-all duration-300 cursor-pointer group mb-8" onClick={() => navigate('/')}>
          <svg className="w-7 h-7 text-white drop-shadow-lg group-hover:rotate-12 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="space-y-6 flex-1">
          {/* Mark Attendance */}
          <div className="w-3 h-3 bg-indigo-400/50 rounded-full hover:bg-indigo-400 transition-all cursor-pointer hover:scale-125" onClick={() => navigate('/mark-attendance')}></div>
          {/* Attendance History */}
          <div className="w-3 h-3 bg-purple-400/50 rounded-full hover:bg-purple-400 transition-all cursor-pointer hover:scale-125" onClick={() => navigate('/attendance-history')}></div>
          {/* Profile Navigation - Now linked to the function */}
          <div className="w-3 h-3 bg-pink-400/50 rounded-full hover:bg-pink-400 transition-all cursor-pointer hover:scale-125" onClick={handleViewProfile}></div> 
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-28 pt-24 pb-12 max-w-7xl mx-auto px-6 relative z-10">
        
        
        {/* Header */}
{/* 🔥 HEADER WITH TOP-MOUNTED LOGOUT */}
{/* 🔥 HEADER - NO CUT OFF! */}
<div className="relative mb-12 pt-8"> {/* Increased pt-8 */}
  {/* 🔥 LOGOUT - SAFE TOP POSITION */}
  <button
    onClick={() => {
      localStorage.clear();
      navigate('/');
    }}
    className="absolute right-4 top-6 lg:right-6 lg:top-10 px-6 py-3 bg-red-500/95 backdrop-blur-xl text-white font-bold rounded-b-2xl rounded-tr-none shadow-2xl hover:bg-red-600 hover:shadow-3xl transition-all duration-300 border border-red-400/40 flex items-center gap-2 text-lg hover:scale-105 z-20 ml-auto mr-4"
  >
    🚪 Logout
  </button>

  <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-xl animate-pulse"></div>
  <div className="relative bg-white/5 backdrop-blur-3xl rounded-3xl p-8 border border-white/20 shadow-2xl pt-20 lg:pt-24"> {/* Extra safe padding */}
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      
      {/* LEFT CONTENT */}
      <div>
        <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 mb-4">
          <svg className="w-5 h-5 text-indigo-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          <span className="text-indigo-200 font-medium">November 2025</span>
        </div>
        <h1 className="text-5xl lg:text-6xl font-black bg-gradient-to-r from-white via-indigo-100 to-purple-100 bg-clip-text text-transparent mb-3 leading-tight">
          Welcome back{'\n'}
          <span className="block text-2xl lg:inline text-indigo-300">
            {user.name || 'Jane Smith'}
          </span>
        </h1>
        <p className="text-xl text-white/80 font-medium">Your attendance journey at a glance ✨</p>
      </div>
      
      {/* RIGHT CONTENT */}
      <div className="flex flex-col items-end gap-4">
        <button
          onClick={handleViewProfile}
          className="px-6 py-3 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 text-white/90 font-bold hover:bg-white/20 transition-all flex items-center shadow-lg"
        >
          <div className="w-6 h-6 bg-pink-400 rounded-full mr-3 border border-white/50 flex items-center justify-center text-xs font-black">
            {(user.name || 'B').charAt(0)}
          </div>
          View Profile →
        </button>
        
        <div className="text-right lg:text-left">
          <div className="text-4xl font-mono text-white/95 font-black bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent mb-2">
            {time.toLocaleTimeString()}
          </div>
          <div className="text-lg text-white/70 font-medium bg-white/5 px-6 py-3 rounded-2xl backdrop-blur-xl border border-white/20 inline-block">
            {time.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Present Days', value: mockStats.present, color: 'from-emerald-500 to-green-600', icon: 'M5 13l4 4L19 7' },
            { label: 'Absent Days', value: mockStats.absent, color: 'from-red-500 to-rose-600', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
            { label: 'Late Days', value: mockStats.late, color: 'from-amber-500 to-yellow-600', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
            { label: 'Streak', value: `${mockStats.currentStreak} days`, color: 'from-blue-500 to-indigo-600', icon: 'M13 10V3L4 14h7v7l9-11h-7z' }
          ].map((stat, idx) => (
            <div key={idx} className="group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
              <div className="relative bg-white/10 backdrop-blur-3xl rounded-3xl p-8 border border-white/20 hover:bg-white/20 hover:shadow-3xl hover:-translate-y-2 transition-all duration-500 h-full flex flex-col justify-between hover:border-white/40">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/70 text-sm font-semibold uppercase tracking-wider mb-1">{stat.label}</p>
                    <p className="text-4xl lg:text-3xl font-black bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-300 border-2 border-white/30`}>
                    <svg className="w-7 h-7 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
                    </svg>
                  </div>
                </div>
                <div className="w-full bg-white/20 h-1 rounded-full group-hover:bg-white/40 transition-all mt-4">
                  <div className="bg-gradient-to-r from-white to-transparent h-full rounded-full w-3/4"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-16">
          <div className="xl:col-span-2">
            <div className="relative bg-gradient-to-br from-white/5 via-indigo-500/5 to-purple-500/5 backdrop-blur-3xl rounded-3xl p-10 border border-white/20 shadow-3xl h-80 flex items-center justify-center group hover:shadow-4xl transition-all duration-700">
              <div className="text-center w-full">
                <div className={`w-28 h-28 mx-auto mb-8 rounded-3xl flex items-center justify-center text-4xl font-black shadow-3xl border-4 transform group-hover:scale-110 transition-all duration-500 ${
                  todayAttendance?.status === 'Present' 
                    ? 'bg-gradient-to-r from-emerald-500 to-green-600 border-emerald-500/50 text-white' 
                    : todayAttendance?.status === 'Checked In' 
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-600 border-blue-500/50 text-white'
                    : 'bg-gradient-to-r from-amber-500 to-yellow-600 border-amber-500/50 text-white'
                }`}>
                  {todayAttendance?.status === 'Present' ? '✅' : todayAttendance?.status === 'Checked In' ? '👋' : '⏰'}
                </div>
                <h3 className="text-3xl font-black text-white mb-4 bg-gradient-to-r from-white to-indigo-100 bg-clip-text text-transparent">Today's Status</h3>
                <p className={`text-2xl font-bold mb-6 ${
                  todayAttendance?.status === 'Present' ? 'text-emerald-400' :
                  todayAttendance?.status === 'Checked In' ? 'text-blue-400' :
                  'text-amber-400'
                }`}>
                  {todayAttendance?.status || 'Not Checked In'}
                </p>
                {todayAttendance?.checkIn && (
                  <p className="text-xl text-white/80 mb-2 font-mono">Checked in at {todayAttendance.checkIn}</p>
                )}
                {todayAttendance?.checkOut && (
                  <p className="text-xl text-white/80 font-mono">Checked out at {todayAttendance.checkOut}</p>
                )}
                <button 
                  onClick={() => navigate('/mark-attendance')}
                  className="bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600 text-white px-12 py-5 rounded-3xl font-bold text-xl shadow-3xl hover:shadow-4xl hover:from-emerald-600 hover:to-green-600 transform hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 border-2 border-white/30"
                >
                  {todayAttendance?.checkOut ? 'View Details →' : 'Check In Now →'}
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <button 
              onClick={() => navigate('/mark-attendance')}
              className="w-full h-32 bg-white/10 backdrop-blur-3xl rounded-3xl p-8 border border-white/20 hover:bg-gradient-to-br hover:from-blue-500/20 hover:to-indigo-500/20 hover:shadow-3xl hover:-translate-y-3 hover:border-blue-400/40 transition-all duration-500 group"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl mx-auto mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all flex items-center justify-center shadow-2xl">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-xl font-bold text-white text-center group-hover:text-blue-300 transition-all">Mark Attendance</p>
            </button>
            
            <button 
              onClick={() => navigate('/attendance-history')}
              className="w-full h-32 bg-white/10 backdrop-blur-3xl rounded-3xl p-8 border border-white/20 hover:bg-gradient-to-br hover:from-purple-500/20 hover:to-pink-500/20 hover:shadow-3xl hover:-translate-y-3 hover:border-purple-400/40 transition-all duration-500 group"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-500 rounded-2xl mx-auto mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all flex items-center justify-center shadow-2xl">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <p className="text-xl font-bold text-white text-center group-hover:text-purple-300 transition-all">History</p>
            </button>
          </div>
        </div>

        {/* 🔥 PERFECT SYNC TABLE - SHOWS LAST 15 DAYS */}
        <div className="bg-white/10 backdrop-blur-3xl rounded-3xl p-8 border border-white/20 mb-12">
          <h2 className="text-3xl font-black text-white mb-8 bg-gradient-to-r from-white to-indigo-100 bg-clip-text text-transparent">
            Recent Attendance (Last 15 Days)
          </h2>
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
                {/* 🔥 SHOW ALL 15 DAYS - FULL MOCK + LIVE */}
                {attendanceData.map((record, index) => (
                  <tr key={record._id || record.date || index} className="border-b border-white/10 hover:bg-white/10 transition-all last:border-b-0">
                    <td className="py-4 pr-4 text-white/90 font-medium">{record.date}</td>
                    <td className="py-4 pr-4 text-white/80 font-mono">{record.checkIn || '-'}</td>
                    <td className="py-4 pr-4 text-white/80 font-mono">{record.checkOut || '-'}</td>
                    <td>
                      <span className={`px-4 py-2 rounded-full text-sm font-bold border ${
                        record.status === 'Present' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-400/30' :
                        record.status === 'Checked In' ? 'bg-blue-500/20 text-blue-400 border-blue-400/30' :
                        record.status === 'Late' ? 'bg-amber-500/20 text-amber-400 border-amber-400/30' :
                        record.status === 'Half Day' ? 'bg-purple-500/20 text-purple-400 border-purple-400/30' :
                        'bg-red-500/20 text-red-400 border-red-400/30'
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

        {/* Footer Spacing */}
        <div className="h-32"></div>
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

export default EmployeeDashboard;