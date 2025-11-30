import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TeamCalendar = () => {
  const navigate = useNavigate();
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();

  // 🔥 3 MODAL COMBINATIONS - RANDOMLY SELECTED
  const modalCombinations = [
    // Combination 1: Engineering high, Sales low
    {
      Engineering: { present: 22, absent: 2, late: 1, leave: 0 },
      HR: { present: 16, absent: 3, late: 1, leave: 0 },
      Design: { present: 18, absent: 2, late: 2, leave: 0 },
      Marketing: { present: 19, absent: 4, late: 1, leave: 0 },
      Sales: { present: 12, absent: 6, late: 2, leave: 1 }
    },
    // Combination 2: HR perfect, Design issues
    {
      Engineering: { present: 20, absent: 3, late: 2, leave: 0 },
      HR: { present: 19, absent: 0, late: 1, leave: 0 },
      Design: { present: 14, absent: 5, late: 2, leave: 1 },
      Marketing: { present: 17, absent: 2, late: 3, leave: 0 },
      Sales: { present: 15, absent: 3, late: 1, leave: 1 }
    },
    // Combination 3: Marketing spike, Engineering average
    {
      Engineering: { present: 18, absent: 4, late: 2, leave: 1 },
      HR: { present: 17, absent: 2, late: 0, leave: 1 },
      Design: { present: 19, absent: 1, late: 1, leave: 1 },
      Marketing: { present: 23, absent: 0, late: 1, leave: 0 },
      Sales: { present: 16, absent: 3, late: 1, leave: 0 }
    }
  ];

  // Get random modal combination
  const getModalData = () => modalCombinations[Math.floor(Math.random() * 3)];

  const handleDateClick = (day) => {
    setSelectedDate(day);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-indigo-900 via-purple-900/50 to-emerald-800/80 overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 opacity-20 pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-400/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-emerald-400/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-indigo-400 to-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="pt-24 pb-12 max-w-7xl mx-auto px-6 relative z-20">
        {/* 🔥 HEADING */}
        <div className="text-center mb-20">
          <h1 className="text-6xl lg:text-7xl font-black bg-gradient-to-r from-white via-purple-100 to-emerald-100 bg-clip-text text-transparent mb-6">
            📅 Team Calendar
          </h1>
          <div className="inline-flex bg-indigo-900/90 backdrop-blur-xl px-8 py-4 rounded-3xl border border-indigo-400/30 text-white font-medium text-xl">
            Click any date for department breakdown
          </div>
        </div>

        {/* 🔥 MONTH NAVIGATION */}
        <div className="bg-indigo-900/80 backdrop-blur-3xl rounded-3xl p-8 border border-indigo-400/30 mb-12 text-center">
          <div className="flex items-center justify-center gap-6 mb-6">
            <button
              onClick={() => setCurrentMonth(prev => prev === 0 ? 11 : prev - 1)}
              className="p-3 bg-white/10 rounded-2xl hover:bg-white/20 text-2xl transition-all"
            >
              ‹
            </button>
            <h2 className="text-4xl font-black text-white">{months[currentMonth]} {currentYear}</h2>
            <button
              onClick={() => setCurrentMonth(prev => prev === 11 ? 0 : prev + 1)}
              className="p-3 bg-white/10 rounded-2xl hover:bg-white/20 text-2xl transition-all"
            >
              ›
            </button>
          </div>
          <button
            onClick={() => {
              setCurrentMonth(new Date().getMonth());
              setCurrentYear(new Date().getFullYear());
            }}
            className="px-8 py-3 bg-emerald-500/20 text-emerald-200 rounded-2xl border border-emerald-400/30 hover:bg-emerald-500/30"
          >
            Today
          </button>
        </div>

        {/* 🔥 MONTH CALENDAR */}
        <div className="bg-indigo-900/70 backdrop-blur-3xl rounded-3xl border border-indigo-400/30 overflow-hidden mb-12">
          {/* Weekday Headers */}
          <div className="grid grid-cols-7 bg-gradient-to-r from-indigo-800 to-purple-800 p-6 border-b border-indigo-400/20">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-white/90 font-bold uppercase text-sm text-center">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="p-6 grid grid-cols-7 gap-3">
            {/* Empty cells */}
            {Array(firstDay).fill().map((_, i) => (
              <div key={`empty-${i}`} className="h-20"></div>
            ))}
            
            {/* Days */}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
              const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              const isToday = dateStr === new Date().toISOString().split('T')[0];
              
              return (
                <div
                  key={day}
                  onClick={() => handleDateClick(dateStr)}
                  className={`group relative h-24 cursor-pointer transition-all rounded-2xl p-4 flex flex-col justify-between hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-emerald-400/50 ${
                    isToday ? 'bg-emerald-500/20 border-emerald-400/50 shadow-emerald-500/25' : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  <div className="text-2xl font-black text-white">{day}</div>
                  <div className="w-full h-2 bg-white/20 rounded-full group-hover:bg-white/30 overflow-hidden">
                    <div 
                      className="h-2 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all"
                      style={{ width: `${85 + Math.floor(Math.random() * 15)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Back Button */}
        <div className="text-center">
          <button
            onClick={() => navigate('/manager-dashboard')}
            className="inline-flex items-center gap-3 px-12 py-6 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xl font-black rounded-3xl shadow-3xl hover:shadow-4xl transition-all"
          >
            👈 Back to Dashboard
          </button>
        </div>
      </div>

      {/* 🔥 DATE MODAL */}
      {isModalOpen && selectedDate && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-6">
          <div className="bg-indigo-900/95 backdrop-blur-3xl rounded-3xl border border-indigo-400/30 max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 shadow-4xl">
            {/* Modal Header */}
            <div className="text-center mb-8 pb-8 border-b border-indigo-400/20">
              <h2 className="text-4xl font-black text-white mb-2">{new Date(selectedDate).toLocaleDateString('en-US', { 
                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
              })}</h2>
              <div className="text-emerald-400 text-2xl font-bold">Team Attendance Breakdown</div>
            </div>

            {/* 🔥 DEPARTMENT STATS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {Object.entries(getModalData()).map(([dept, stats]) => (
                <div key={dept} className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                  <h3 className="text-xl font-black text-white capitalize mb-4 flex items-center gap-3">
                    {dept.charAt(0)}{dept.slice(1).toLowerCase()}
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      stats.present / (stats.present + stats.absent + stats.late + stats.leave) > 0.8 
                        ? 'bg-emerald-500/30 text-emerald-400' 
                        : 'bg-amber-500/30 text-amber-400'
                    }`}>
                      {(stats.present / (stats.present + stats.absent + stats.late + stats.leave) * 100).toFixed(0)}%
                    </span>
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-emerald-500/20 rounded-xl">
                      <span className="text-emerald-300 font-medium">Present</span>
                      <span className="text-2xl font-black text-emerald-400">{stats.present}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-red-500/20 rounded-xl">
                      <span className="text-red-300 font-medium">Absent</span>
                      <span className="text-2xl font-bold text-red-400">{stats.absent}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-amber-500/20 rounded-xl">
                      <span className="text-amber-300 font-medium">Late</span>
                      <span className="text-2xl font-bold text-amber-400">{stats.late}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-blue-500/20 rounded-xl">
                      <span className="text-blue-300 font-medium">Leave</span>
                      <span className="text-2xl font-bold text-blue-400">{stats.leave}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Close Button */}
            <div className="text-center mt-12 pt-8 border-t border-indigo-400/20">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-12 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xl font-black rounded-3xl shadow-2xl hover:shadow-3xl transition-all hover:scale-105"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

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

export default TeamCalendar;
