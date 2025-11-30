import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import EmployeeDashboard from './components/Employee/Dashboard';
import MarkAttendance from './components/Employee/MarkAttendance';
import AttendanceHistory from './components/Employee/AttendanceHistory';
import Profile from './components/Employee/Profile';
// 🔥 MANAGER ROUTES
import ManagerDashboard from './components/Manager/ManagerDashboard';
import AllEmployees from './components/Manager/AllEmployees';
import TeamCalendar from './components/Manager/TeamCalendar';
import Reports from './components/Manager/Reports';

function App() {
  return (
    <Router>
      <div className="min-h-screen w-screen">
        <Routes>
          {/* 🔥 PUBLIC ROUTE */}
          <Route path="/" element={<Login />} />
          
          {/* 🔥 EMPLOYEE ROUTES - Full Paths */}
          <Route 
            path="/employee-dashboard" 
            element={
              <RequireAuth>
                <EmployeeDashboard />
              </RequireAuth>
            } 
          />
          <Route 
            path="/mark-attendance" 
            element={
              <RequireAuth>
                <MarkAttendance />
              </RequireAuth>
            } 
          />
          <Route 
            path="/attendance-history" 
            element={
              <RequireAuth>
                <AttendanceHistory />
              </RequireAuth>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <RequireAuth>
                <Profile />
              </RequireAuth>
            } 
          />

          {/* 🔥 MANAGER ROUTES - Full Paths */}
          <Route 
            path="/manager-dashboard" 
            element={
              <RequireAuth role="manager">
                <ManagerDashboard />
              </RequireAuth>
            } 
          />
          <Route 
            path="/all-employees" 
            element={
              <RequireAuth role="manager">
                <AllEmployees />
              </RequireAuth>
            } 
          />
          <Route 
            path="/team-calendar" 
            element={
              <RequireAuth role="manager">
                <TeamCalendar />
              </RequireAuth>
            } 
          />
          <Route 
            path="/reports" 
            element={
              <RequireAuth role="manager">
                <Reports />
              </RequireAuth>
            } 
          />

          {/* 🔥 FALLBACK */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

// 🔥 SIMPLIFIED Auth Guard
const RequireAuth = ({ children, role }) => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  // No user -> Login
  if (!user?.email) {
    return <Navigate to="/" replace />;
  }
  
  // Manager role required
  if (role === 'manager' && user.role !== 'manager') {
    return <Navigate to="/employee-dashboard" replace />;
  }
  
  return children;
};

export default App;
