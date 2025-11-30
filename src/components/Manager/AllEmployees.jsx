import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockEmployees } from '../../data/mockEmployees';

const AllEmployees = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [filters, setFilters] = useState({ name: '', status: 'All', date: '' });

  // 🔥 SHUFFLE 20 EMPLOYEES ON LOAD
  useEffect(() => {
    const shuffled = [...mockEmployees].sort(() => Math.random() - 0.5);
    setEmployees(shuffled);
  }, []);

  const filteredEmployees = employees.filter(emp => {
    const nameMatch = emp.name.toLowerCase().includes(filters.name.toLowerCase());
    const statusMatch = filters.status === 'All' || emp.status === filters.status;
    const dateMatch = !filters.date || emp.date === filters.date;
    return nameMatch && statusMatch && dateMatch;
  });

  // 🔥 PIE CHART DATA - 15+ PER DEPT (Realistic)
  const getDeptSummary = () => ({
    Engineering: 18 + Math.floor(Math.random() * 8),    // 18-26
    HR: 15 + Math.floor(Math.random() * 6),             // 15-21  
    Design: 16 + Math.floor(Math.random() * 5),         // 16-21
    Marketing: 17 + Math.floor(Math.random() * 4),      // 17-21
    Sales: 14 + Math.floor(Math.random() * 7)           // 14-21
  });

  const todaySummary = getDeptSummary();
  const threeMonths = getDeptSummary();
  const sixMonths = getDeptSummary();

  const statuses = ['All', 'Present', 'Absent', 'Late', 'On Leave'];
  const dates = [...new Set(mockEmployees.map(e => e.date))].sort().reverse();

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-indigo-900 via-purple-900/50 to-emerald-800/80 overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 opacity-20 pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-400/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-emerald-400/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-indigo-400 to-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="pt-24 pb-12 max-w-7xl mx-auto px-6 relative z-20">
        {/* 🔥 HEADING */}
        <div className="text-center mb-20">
          <h1 className="text-6xl lg:text-7xl font-black bg-gradient-to-r from-white via-purple-100 to-emerald-100 bg-clip-text text-transparent mb-6 drop-shadow-2xl">
            👥 All Employees
          </h1>
          <div className="inline-flex bg-indigo-900/90 backdrop-blur-xl px-8 py-4 rounded-3xl border border-indigo-400/30 text-white font-medium text-xl shadow-2xl">
            Complete Team Directory ({mockEmployees.length} employees)
          </div>
        </div>

        {/* 🔥 INDIGO FILTERS */}
        <div className="bg-indigo-900/80 backdrop-blur-3xl rounded-3xl p-8 border border-indigo-400/30 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-white/90 text-sm font-semibold mb-2">🔍 Employee Name</label>
              <input
                type="text" placeholder="Search by name..."
                value={filters.name}
                onChange={(e) => setFilters({...filters, name: e.target.value})}
                className="w-full bg-indigo-800/70 backdrop-blur-xl border-2 border-indigo-400/40 rounded-2xl px-4 py-3 text-white text-lg focus:ring-4 focus:ring-indigo-400/60 focus:border-white"
              />
            </div>
            <div>
              <label className="block text-white/90 text-sm font-semibold mb-2">📊 Status</label>
              <select 
                value={filters.status} 
                onChange={(e) => setFilters({...filters, status: e.target.value})}
                className="w-full bg-indigo-800/70 backdrop-blur-xl border-2 border-indigo-400/40 rounded-2xl px-4 py-3 text-white text-lg focus:ring-4 focus:ring-indigo-400/60"
              >
                {statuses.map(status => <option key={status} value={status}>{status}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-white/90 text-sm font-semibold mb-2">📅 Date</label>
              <select 
                value={filters.date} 
                onChange={(e) => setFilters({...filters, date: e.target.value})}
                className="w-full bg-indigo-800/70 backdrop-blur-xl border-2 border-indigo-400/40 rounded-2xl px-4 py-3 text-white text-lg focus:ring-4 focus:ring-indigo-400/60"
              >
                <option value="">All Dates</option>
                {dates.map(date => <option key={date} value={date}>{date}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* 🔥 TABLE - SAME AS BEFORE */}
        <div className="bg-indigo-900/60 backdrop-blur-3xl rounded-3xl border border-indigo-400/30 overflow-hidden mb-12">
          <div className="p-8 border-b border-indigo-400/20 flex justify-between items-center">
            <h2 className="text-3xl font-black text-white flex items-center gap-3">
              📋 Employee Directory ({filteredEmployees.length} shown)
            </h2>
            <button onClick={() => navigate('/manager-dashboard')} className="px-6 py-2 bg-emerald-500/20 text-emerald-200 rounded-xl border border-emerald-400/30 hover:bg-emerald-500/30 transition-all">
              ← Back to Dashboard
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr className="border-b border-indigo-400/20">
                  <th className="text-left py-6 px-8 text-white/90 font-semibold text-lg w-48">Employee</th>
                  <th className="text-left py-6 px-8 text-white/90 font-semibold text-lg w-32">Dept</th>
                  <th className="text-left py-6 px-8 text-white/90 font-semibold text-lg w-28">Status</th>
                  <th className="text-left py-6 px-8 text-white/90 font-semibold text-lg w-32">Date</th>
                  <th className="text-left py-6 px-8 text-white/90 font-semibold text-lg w-32">Time</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map((emp, idx) => (
                  <tr key={idx} className="border-b border-indigo-400/10 hover:bg-indigo-800/30 transition-all">
                    <td className="py-6 px-8">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-xl font-bold text-white">
                          {emp.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-white">{emp.name}</div>
                          <div className="text-white/60 text-sm font-mono">{emp.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-6 px-8">
                      <span className="px-4 py-1 bg-indigo-500/20 rounded-xl text-indigo-100 text-sm font-medium">{emp.dept}</span>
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
                    <td className="py-6 px-8 text-white/90 font-mono">{emp.date}</td>
                    <td className="py-6 px-8 text-white/90 font-mono">{emp.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 🔥 3 TIME PERIOD PIE CHARTS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[
            { title: '📅 Today', data: todaySummary },
            { title: '📊 3 Months', data: threeMonths },
            { title: '📈 6 Months', data: sixMonths }
          ].map(({ title, data }, idx) => (
            <div key={idx} className="bg-indigo-900/70 backdrop-blur-3xl rounded-3xl p-8 border border-indigo-400/30 group hover:scale-[1.02] hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-black text-white mb-8 text-center flex items-center justify-center gap-3">
                {title}
              </h3>
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                {Object.entries(data).map(([dept, count]) => (
                  <div key={dept} className="flex items-center gap-3 p-4 bg-white/10 rounded-2xl group-hover:bg-white/20 transition-all">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold text-white shadow-lg ${
                      dept === 'Engineering' ? 'bg-indigo-400' :
                      dept === 'HR' ? 'bg-emerald-400' :
                      dept === 'Design' ? 'bg-purple-400' :
                      dept === 'Marketing' ? 'bg-orange-400' : 'bg-pink-400'
                    }`}>
                      {dept.charAt(0)}
                    </div>
                    <div>
                      <div className="text-white font-bold text-xl">{count}</div>
                      <div className="text-white/70 text-sm capitalize">{dept}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
     {/* 🔥 FULL CIRCLE PIE CHARTS - Colored = Attendance % */}
<div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mt-16">
  {[
    { dept: 'Engineering', attendance: 78, total: 25, color: 'from-indigo-400 to-indigo-600', icon: '⚙️' },
    { dept: 'HR', attendance: 85, total: 20, color: 'from-emerald-400 to-emerald-600', icon: '👥' },
    { dept: 'Design', attendance: 72, total: 22, color: 'from-purple-400 to-purple-600', icon: '🎨' },
    { dept: 'Marketing', attendance: 81, total: 24, color: 'from-orange-400 to-orange-600', icon: '📈' },
    { dept: 'Sales', attendance: 68, total: 21, color: 'from-pink-400 to-pink-600', icon: '💰' }
  ].map(({ dept, attendance, total, color, icon }, idx) => {
    // Calculate circumference and offset for the SVG circle dash
    const radius = 14;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (attendance / 100) * circumference;

    // Split color strings to extract hex codes for the linear gradient
    // Note: This relies on a specific Tailwind format (e.g., 'from-indigo-400 to-indigo-600')
    const startColor = color.split(' ')[0].replace('from-', '');
    const endColor = color.split(' ')[1].replace('to-', '');
    
    // Simple utility to map common Tailwind classes to a rough hex value for the SVG gradient
    const tailwindToHex = (cls) => {
        const shade = cls.match(/\d+/) ? cls.match(/\d+/)[0] : '500'; // Get shade or default to 500
        const name = cls.replace(/-\d+/, '');
        // A very rough approximation for demonstration
        const colorMap = {
            'indigo': `#6366f1`, // Indigo 500
            'emerald': `#10b981`, // Emerald 500
            'purple': `#a855f7`, // Purple 500
            'orange': `#f97316`, // Orange 500
            'pink': `#ec4899`, // Pink 500
        };
        // Use a 600 shade if possible, otherwise fall back to the name
        return colorMap[name] || '#ffffff';
    };

    return (
      <div key={idx} className="bg-indigo-900/70 backdrop-blur-3xl rounded-3xl p-8 border border-indigo-400/30 group hover:scale-[1.05] transition-all hover:shadow-2xl">
        {/* Header */}
        <div className="text-center mb-6">
          <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${color} rounded-2xl flex items-center justify-center text-xl shadow-xl group-hover:rotate-12 transition-all duration-500`}>
            {icon}
          </div>
          <h4 className="text-xl font-black text-white capitalize mb-1">{dept}</h4>
          <div className="text-white/60 text-sm">({attendance}/{total})</div>
        </div>
        
        {/* 🔥 FULL CIRCLE SVG PIE */}
        <div className="relative w-32 h-32 mx-auto mb-6">
          <svg className="w-32 h-32 transform -rotate-90 mx-auto" viewBox="0 0 36 36">
            <defs>
              <linearGradient id={`gradient-${idx}`} x1="0%" y1="0%" x2="100%" y2="100%">
                {/* Use helper function to convert Tailwind color class structure to hex for SVG */}
                <stop offset="0%" stopColor={tailwindToHex(startColor)} />
                <stop offset="100%" stopColor={tailwindToHex(endColor)} />
              </linearGradient>
            </defs>

            {/* Background Circle (Gray) */}
            <circle
              cx="18"
              cy="18"
              r={radius}
              stroke="#374151" // gray-700 equivalent
              strokeWidth="3"
              fill="none"
              strokeDasharray={circumference}
              className="transition-all duration-1000"
            /> {/* <-- CORRECTED TAG */}

            {/* Colored Foreground Circle */}
            <circle
              cx="18"
              cy="18"
              r={radius}
              stroke={`url(#gradient-${idx})`}
              strokeWidth="3"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-1000 origin-center group-hover:stroke-opacity-100"
            /> {/* <-- CORRECTED TAG */}

          </svg> {/* <-- CORRECTED TAG */}
          
          {/* Center Text */}
          <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
            <div className="text-2xl font-black text-white drop-shadow-lg">{attendance}%</div>
            <div className="text-white/60 text-xs uppercase tracking-wider">Attendance</div>
          </div>
        </div>
        
        {/* Percentage Bar */}
        <div className="text-center">
          <div className="h-3 bg-white/10 rounded-full overflow-hidden mb-2 mx-4">
            <div 
              className={`h-3 bg-gradient-to-r ${color} rounded-full transition-all duration-1000`}
              style={{ width: `${attendance}%` }}
            />
          </div>
          <div className="text-sm text-white/70 font-mono">Active: {attendance}/{total}</div>
        </div>
      </div>
    );
  })}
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

export default AllEmployees;
