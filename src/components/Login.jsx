import { useState } from 'react';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('employee');
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', employeeId: '', department: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const MANAGER_CREDENTIALS = { email: 'manager@company.com', password: 'manager123' };

  // MOCK EMPLOYEE DATA (used for the initial employee login check)
  const MOCK_EMPLOYEE_DATA = { 
    email: 'employee@company.com', 
    password: 'password123',
    name: 'Jane Smith',
    employeeId: 'EMP123',
    department: 'Engineering'
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    await new Promise(resolve => setTimeout(resolve, 1200));

    if (isLogin) {
      if (role === 'manager') {
        if (formData.email !== MANAGER_CREDENTIALS.email || 
            formData.password !== MANAGER_CREDENTIALS.password) {
          setError('❌ Invalid manager credentials');
          setLoading(false);
          return;
        }
        localStorage.setItem('user', JSON.stringify({ role, email: formData.email }));

      } else { // Employee Login
        if (formData.email !== MOCK_EMPLOYEE_DATA.email || 
            formData.password !== MOCK_EMPLOYEE_DATA.password) {
          setError('❌ Invalid employee credentials');
          setLoading(false);
          return;
        }
        // Store full mock data for employee on successful login
        localStorage.setItem('user', JSON.stringify({ 
            role: 'employee', 
            email: MOCK_EMPLOYEE_DATA.email, 
            name: MOCK_EMPLOYEE_DATA.name, 
            employeeId: MOCK_EMPLOYEE_DATA.employeeId, 
            department: MOCK_EMPLOYEE_DATA.department 
        }));
      }
      
      // PERFECT REDIRECTS
      window.location.href = role === 'manager' ? '/manager-dashboard' : '/employee-dashboard';
      
    } else {
      // Sign Up Logic (already saves all data)
      if (!formData.name || !formData.email || !formData.password || 
          !formData.employeeId || !formData.department) {
        setError('❌ Please fill all required fields');
        setLoading(false);
        return;
      }
      localStorage.setItem('user', JSON.stringify({ 
        role: 'employee', 
        email: formData.email, 
        name: formData.name,
        employeeId: formData.employeeId,
        department: formData.department
      }));
      setIsLogin(true);
      setFormData({ name: '', email: '', password: '', employeeId: '', department: '' });
      setError('✅ Account created! Now login with your credentials.');
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-80 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      {/* SMOOTH SCROLLING MODAL - NO SCROLLBAR */}
      <div className="relative bg-white/10 backdrop-blur-3xl shadow-3xl rounded-3xl w-full max-w-lg h-[95vh] flex flex-col overflow-hidden border border-white/20 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent hover:scrollbar-thumb-white/40">
        
        {/* Header - Fixed */}
        <div className="flex-shrink-0 p-8 text-center border-b border-white/10">
          <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-2xl border-4 border-white/30">
            <svg className="w-10 h-10 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
          </div>
          <h1 className="text-3xl font-black bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent mb-1 tracking-tight">
            Employee Attendance
          </h1>
          <p className="text-white/80 text-sm font-medium">Track attendance with precision</p>
        </div>

        {/* SCROLLABLE CONTENT - SMOOTH */}
        <div className="flex-1 p-6 pb-12 overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent scrollbar-thumb-rounded hover:scrollbar-thumb-white/40 scrollbar-w-2">
          
          {/* Tab Toggle */}
          <div className="flex bg-white/10 backdrop-blur-xl rounded-2xl p-1 mb-6 border border-white/20">
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
                isLogin 
                  ? 'bg-white/20 backdrop-blur-xl text-white shadow-md border-white/30 scale-105' 
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              Sign In
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
                !isLogin 
                  ? 'bg-white/20 backdrop-blur-xl text-white shadow-md border-white/30 scale-105' 
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Role Selection */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-white/90 mb-4">Select Role</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setRole('employee')}
                className={`group p-5 rounded-xl border-2 transition-all duration-300 backdrop-blur-xl ${
                  role === 'employee'
                    ? 'border-indigo-400/50 bg-indigo-500/20 shadow-xl scale-105 ring-2 ring-indigo-400/50'
                    : 'border-white/20 bg-white/5 hover:border-white/40 hover:bg-white/10 hover:shadow-xl hover:scale-102'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl mx-auto mb-2 flex items-center justify-center transition-all duration-300 ${
                  role === 'employee' ? 'bg-indigo-400 shadow-lg shadow-indigo-500/25' : 'bg-indigo-400/50 group-hover:bg-indigo-400/80'
                }`}>
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div className="font-semibold text-white text-base">Employee</div>
              </button>
              <button
                onClick={() => setRole('manager')}
                className={`group p-5 rounded-xl border-2 transition-all duration-300 backdrop-blur-xl ${
                  role === 'manager'
                    ? 'border-purple-400/50 bg-purple-500/20 shadow-xl scale-105 ring-2 ring-purple-400/50'
                    : 'border-white/20 bg-white/5 hover:border-white/40 hover:bg-white/10 hover:shadow-xl hover:scale-102'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl mx-auto mb-2 flex items-center justify-center transition-all duration-300 ${
                  role === 'manager' ? 'bg-purple-400 shadow-lg shadow-purple-500/25' : 'bg-purple-400/50 group-hover:bg-purple-400/80'
                }`}>
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <div className="font-semibold text-white text-base">Manager</div>
              </button>
            </div>
            {role === 'manager' && (
              <div className="mt-3 p-3 bg-purple-500/20 backdrop-blur-xl border border-purple-400/30 rounded-xl">
                <p className="text-xs font-mono text-purple-100">
                  👤 <span className="font-bold">manager@company.com</span><br/>
                  🔑 <span className="font-bold">manager123</span>
                </p>
              </div>
            )}
            {role === 'employee' && isLogin && (
              <div className="mt-3 p-3 bg-indigo-500/20 backdrop-blur-xl border border-indigo-400/30 rounded-xl">
                <p className="text-xs font-mono text-indigo-100">
                  👤 <span className="font-bold">{MOCK_EMPLOYEE_DATA.email}</span><br/>
                  🔑 <span className="font-bold">{MOCK_EMPLOYEE_DATA.password}</span>
                </p>
              </div>
            )}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div>
                  <label className="block text-sm font-semibold text-white/90 mb-2">Full Name</label>
                  <input
                    name="name"
                    type="text"
                    className="w-full px-4 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-white/40 text-white placeholder-white/50 transition-all duration-200"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleInputChange}
                    required={!isLogin}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-white/90 mb-2">Employee ID</label>
                    <input
                      name="employeeId"
                      type="text"
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-white/40 text-white placeholder-white/50 transition-all duration-200"
                      placeholder="EMP001"
                      value={formData.employeeId}
                      onChange={handleInputChange}
                      required={!isLogin}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-white/90 mb-2">Department</label>
                    <select
                      name="department"
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-white/40 text-white transition-all duration-200"
                      value={formData.department}
                      onChange={handleInputChange}
                      required={!isLogin}
                    >
                      <option value="" className="text-gray-400">Select Dept</option>
                      <option value="Engineering">Engineering</option>
                      <option value="HR">HR</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Sales">Sales</option>
                    </select>
                  </div>
                </div>
              </>
            )}
            
            <div>
              <label className="block text-sm font-semibold text-white/90 mb-2">Email Address</label>
              <input
                name="email"
                type="email"
                className="w-full px-4 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-white/40 text-white placeholder-white/50 transition-all duration-200"
                placeholder="employee@company.com"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-white/90 mb-2">Password</label>
              <input
                name="password"
                type="password"
                className="w-full px-4 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-white/40 text-white placeholder-white/50 transition-all duration-200"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>

            {error && (
              <div className="p-3 bg-red-500/20 backdrop-blur-xl border border-red-400/40 rounded-xl">
                <p className="text-sm text-red-100 font-medium">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white py-4 px-6 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transform hover:-translate-y-0.5 hover:scale-[1.01] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Processing...</span>
                </>
              ) : (
                isLogin ? 'Sign In' : 'Create Account'
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.2);
          border-radius: 2px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: rgba(255,255,255,0.4);
        }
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

export default Login;