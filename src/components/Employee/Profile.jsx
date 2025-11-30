import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [nextDayNote, setNextDayNote] = useState('');
  const [yesterdayNote, setYesterdayNote] = useState('');
  const [noteStatus, setNoteStatus] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // --- Date Utility Functions ---
  const today = new Date().toISOString().split('T')[0];
  const getNextDay = () => {
    const next = new Date();
    next.setDate(next.getDate() + 1);
    return next.toISOString().split('T')[0];
  };
  const getYesterday = () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday.toISOString().split('T')[0];
  };

  // Load user data and notes on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/');
      return;
    }
    
    const userData = JSON.parse(storedUser);
    setUser(userData);

    const storedYesterdayNote = localStorage.getItem(`note_${userData.email}_${getYesterday()}`);
    setYesterdayNote(storedYesterdayNote || 'No notes were recorded for yesterday.');

    const storedNextDayNote = localStorage.getItem(`note_${userData.email}_${getNextDay()}`);
    setNextDayNote(storedNextDayNote || '');
    
  }, [navigate]);

  const handleSaveNote = () => {
    if (nextDayNote.trim() === '') {
      setNoteStatus('Note cannot be empty!');
      return;
    }

    const nextDayDate = getNextDay();
    localStorage.setItem(`note_${user.email}_${nextDayDate}`, nextDayNote.trim());
    setNoteStatus(`✅ Task saved for ${nextDayDate}!`);
    setTimeout(() => setNoteStatus(''), 3000);
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900/50 to-pink-800/80">
        <div className="text-2xl text-white animate-pulse">Loading Profile...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-indigo-900 via-purple-900/50 to-pink-800/80 overflow-x-hidden relative">
      
      {/* 🔥 Enhanced Animated Background */}
      <div className="fixed inset-0 opacity-20 pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        <div className="absolute top-1/2 right-10 w-60 h-60 bg-gradient-to-r from-indigo-400 to-blue-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-6000"></div>
      </div>

      {/* 🔥 Floating Navigation */}
      <div className="fixed top-8 left-8 z-50">
        <button
          onClick={() => navigate(-1)}
          className="group relative p-4 bg-white/10 backdrop-blur-3xl rounded-2xl text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 border border-white/20 shadow-2xl hover:shadow-3xl hover:shadow-pink-500/25"
          title="Go Back"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl blur opacity-0 group-hover:opacity-75 transition duration-300 animate-ping"></div>
        </button>
      </div>

      {/* 🔥 Main Content */}
      <div className="pt-28 pb-16 max-w-6xl mx-auto px-6 relative z-20">
        
        {/* 🔥 Enhanced Profile Header */}
        <div className="text-center mb-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-indigo-500/20 rounded-3xl blur-xl animate-pulse-slow"></div>
          <div className="relative bg-white/10 backdrop-blur-3xl rounded-3xl p-10 border border-white/20 shadow-3xl hover:shadow-4xl transition-all duration-500">
            {/* 🔥 3D Avatar */}
            <div className="relative mx-auto mb-8">
              <div className="w-36 h-36 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-3xl flex items-center justify-center text-6xl font-black text-white shadow-3xl border-8 border-white/20 rotate-6 hover:rotate-0 transition-all duration-500 hover:scale-110">
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div className="absolute -inset-2 bg-gradient-to-r from-pink-400 to-purple-400 rounded-3xl blur-xl animate-pulse opacity-50"></div>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-black bg-gradient-to-r from-white via-pink-100 to-purple-100 bg-clip-text text-transparent mb-4 tracking-tight">
              {user.name || 'Employee Profile'}
            </h1>
            <div className="inline-flex bg-gradient-to-r from-pink-500/20 to-purple-500/20 backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/20 text-xl font-semibold text-pink-100">
              {user.department || 'Engineering Team'}
            </div>
          </div>
        </div>

        {/* 🔥 Enhanced Stats Grid */}
       {/* 🔥 FIXED Stats Grid - CLEAR TEXT */}
<div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-16">
  {[
    { label: 'Today', value: today.split('-').reverse().join('/'), icon: '📅', color: 'emerald' },
    { label: 'Role', value: (user.role || 'Developer').length > 12 ? `${(user.role || 'Developer').substring(0,12)}...` : user.role || 'Developer', icon: '👨‍💻', color: 'purple' },
    { label: 'ID', value: user.employeeId?.length > 10 ? `${user.employeeId.substring(0,10)}...` : user.employeeId || 'EMP-001', icon: '🆔', color: 'blue' },
    { label: 'Email', value: user.email ? `${user.email.split('@')[0].substring(0,10)}...@${user.email.split('@')[1]}` : 'user@example.com', icon: '✉️', color: 'pink' }
  ].map((stat, idx) => (
    <div key={idx} className={`group bg-white/10 backdrop-blur-3xl rounded-3xl p-6 lg:p-8 border border-white/20 hover:shadow-3xl hover:shadow-${stat.color}-500/25 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 relative overflow-hidden min-h-[120px] flex flex-col justify-center`}>
      {/* REMOVED gradient overlay */}
      <div className="relative flex flex-col items-center text-center h-full justify-center space-y-3">
        <div className={`w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-r from-${stat.color}-500 to-${stat.color}-600 rounded-2xl flex items-center justify-center shadow-2xl text-2xl mb-3 group-hover:scale-110 transition-all mx-auto`}>
          {stat.icon}
        </div>
        <p className="text-white/90 text-xs lg:text-sm uppercase tracking-wider font-semibold mb-1 px-2">
          {stat.label}
        </p>
        <p className="text-2xl lg:text-3xl font-black text-white drop-shadow-lg px-2 line-clamp-2 max-w-full break-words leading-tight">
          {stat.value}
        </p>
      </div>
    </div>
  ))}
</div>

        {/* 🔥 Enhanced Task Management */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* 🔥 Yesterday's Review - Glass Card */}
          {/* 🔥 ENHANCED Yesterday's Task Card */}
<div className="group relative bg-white/10 backdrop-blur-3xl rounded-3xl p-10 border border-white/20 shadow-3xl hover:shadow-4xl transition-all duration-500 hover:scale-[1.02]">
  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-3xl -z-10 group-hover:opacity-100 transition-all opacity-0"></div>
  
  {/* Header */}
  <div className="flex items-center mb-8">
    <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center text-2xl mr-4 shadow-2xl">
      📅
    </div>
    <div>
      <h2 className="text-3xl font-black text-white drop-shadow-lg mb-1">Yesterday's Tasks</h2>
      <p className="text-purple-200 font-medium text-lg">{getYesterday()}</p>
    </div>
  </div>
  
  {/* Content Area */}
  <div className="relative p-8 bg-white/5 rounded-2xl border border-white/10 min-h-[220px] flex items-start group-hover:bg-white/10 transition-all duration-300">
    <div className="w-full text-white/95 text-lg leading-relaxed max-w-full">
      {yesterdayNote === 'No notes were recorded for yesterday.' ? (
        <div className="space-y-3 p-4 border-2 border-dashed border-purple-400/50 rounded-2xl bg-purple-500/5">
          <div className="text-purple-300 italic text-center mb-4">✨ No tasks recorded yet</div>
          <div className="text-white/80 space-y-2 text-sm">
            <p>• What did you accomplish yesterday?</p>
            <p>• Any blockers or achievements?</p>
            <p>• Team meetings attended?</p>
            <p>• Code reviews completed?</p>
          </div>
        </div>
      ) : (
        <div className="whitespace-pre-wrap max-h-[180px] overflow-y-auto scrollbar-thin scrollbar-thumb-purple-500/50 scrollbar-track-transparent pr-2">
          {yesterdayNote}
        </div>
      )}
    </div>
  </div>
  
  {/* Action Buttons */}
  <div className="flex gap-3 mt-6">
    <button
      onClick={() => setIsEditing(true)}
      className="flex-1 bg-gradient-to-r from-purple-500 to-indigo-500 text-white py-3 rounded-2xl font-bold shadow-2xl hover:shadow-3xl hover:from-purple-600 hover:to-indigo-600 transition-all duration-300 border border-purple-400/30 flex items-center justify-center gap-2"
    >
      ✏️ Edit Note
    </button>
    <button
      onClick={() => setIsEditing(false)}
      className="px-6 bg-white/20 backdrop-blur-xl text-white py-3 rounded-2xl font-bold hover:bg-white/30 hover:shadow-2xl transition-all duration-300 border border-white/30 flex items-center justify-center"
    >
      ✅ Done
    </button>
  </div>
</div>

          {/* 🔥 Next Day Planning - Interactive Card */}
          <div className="group relative bg-white/10 backdrop-blur-3xl rounded-3xl p-10 border border-white/20 shadow-3xl hover:shadow-4xl transition-all duration-500 hover:scale-[1.02]">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-pink-500/10 rounded-3xl -z-10 group-hover:opacity-100 transition-all opacity-0"></div>
            <div className="flex items-center mb-8">
              <div className="w-14 h-14 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-2xl flex items-center justify-center text-2xl mr-4 shadow-2xl">
                📝
              </div>
              <div>
                <h2 className="text-3xl font-black bg-gradient-to-r from-white to-indigo-100 bg-clip-text text-transparent">Tomorrow's Plan</h2>
                <p className="text-indigo-200 font-medium">{getNextDay()}</p>
              </div>
            </div>
            
            <textarea
              value={nextDayNote}
              onChange={(e) => setNextDayNote(e.target.value)}
              placeholder="• Complete project documentation&#10;• Review PR #123&#10;• Team sync at 2 PM&#10;• Deploy staging build..."
              rows="6"
              className="w-full px-6 py-5 mb-6 bg-white/10 backdrop-blur-2xl border-2 border-white/20 rounded-2xl focus:ring-4 focus:ring-indigo-500/30 focus:border-white/40 text-white placeholder-white/50 text-lg font-medium resize-none transition-all duration-300 hover:border-white/30"
            />
            
            <button
              onClick={handleSaveNote}
              className="w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white py-4 rounded-2xl font-black text-xl shadow-3xl hover:shadow-4xl hover:scale-[1.02] hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transition-all duration-300 border-2 border-indigo-400/30"
            >
              🚀 Save Tomorrow's Tasks
            </button>
            
            {noteStatus && (
              <div className={`mt-4 p-4 rounded-2xl text-center font-bold text-lg transition-all ${
                noteStatus.startsWith('✅') 
                  ? 'bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 animate-bounce' 
                  : 'bg-red-500/20 border border-red-400/30 text-red-300'
              }`}>
                {noteStatus}
              </div>
            )}
          </div>
        </div>

        {/* 🔥 Quick Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-20">
          <button 
            onClick={() => navigate('/attendance-history')} 
            className="px-12 py-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-3xl font-bold text-lg shadow-3xl hover:shadow-4xl hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 border-2 border-emerald-400/30 transform hover:-translate-y-1"
          >
            📊 View Attendance
          </button>
          <button 
            onClick={() => navigate('/employee-dashboard')} 
            className="px-12 py-6 bg-white/20 backdrop-blur-xl rounded-3xl border border-white/30 text-white font-bold text-lg hover:bg-white/30 hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1"
          >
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
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        .animation-delay-6000 { animation-delay: 6s; }
        .animate-pulse-slow { animation: pulse-slow 4s infinite; }
      `}</style>
    </div>
  );
};

export default Profile;
