const express = require('express');
const cors = require('cors');
// Mocking Mongoose objects without actual database connection logic
const mongoose = require('mongoose');

// Mock Data structure based on the frontend's needs
const mockData = {
    // Corresponds to GET /api/dashboard/employee
    employeeStats: { present: 20, absent: 2, late: 3, currentStreak: 5, totalDays: 25 }, 
    // Corresponds to GET /api/dashboard/manager
    managerStats: {
        totalEmployees: 100,
        presentToday: 95,
        absentToday: 5,
        attendanceRate: 95, // %
        deptSummary: [
            { dept: 'Engineering', present: 78, total: 25, attendance: 78, color: 'from-indigo-400 to-indigo-600', icon: '⚙️' },
            { dept: 'HR', present: 85, total: 20, attendance: 85, color: 'from-emerald-400 to-emerald-600', icon: '👥' },
            { dept: 'Design', present: 72, total: 22, attendance: 72, color: 'from-purple-400 to-purple-600', icon: '🎨' },
            { dept: 'Marketing', present: 81, total: 24, attendance: 81, color: 'from-orange-400 to-orange-600', icon: '📈' },
            { dept: 'Sales', present: 68, total: 21, attendance: 68, color: 'from-pink-400 to-pink-600', icon: '💰' }
        ]
    },
    // Corresponds to GET /api/attendance/my-history
    attendanceHistory: [
        { date: '2025-11-30', checkIn: '08:55 AM', checkOut: '05:05 PM', status: 'Present', totalHours: 8.5 },
        { date: '2025-11-29', checkIn: '09:15 AM', checkOut: '05:00 PM', status: 'Late', totalHours: 7.75 },
        { date: '2025-11-28', checkIn: '09:00 AM', checkOut: '05:30 PM', status: 'Present', totalHours: 8.5 },
        { date: '2025-11-27', checkIn: '08:58 AM', checkOut: '01:00 PM', status: 'Half Day', totalHours: 4 },
        { date: '2025-11-26', checkIn: '09:02 AM', checkOut: '05:02 PM', status: 'Present', totalHours: 8 },
    ],
    // Corresponds to GET /api/attendance/today
    todayStatus: { date: '2025-11-30', checkIn: '08:55 AM', status: 'Checked In' },
    // Corresponds to GET /api/attendance/all (Mocking list of employees)
    allEmployees: [
        { id: 'EMP001', name: 'Jane Smith', department: 'Engineering', role: 'employee', status: 'Present', checkIn: '08:55 AM' },
        { id: 'EMP002', name: 'Bob Johnson', department: 'HR', role: 'employee', status: 'Absent', checkIn: null },
        { id: 'EMP003', name: 'Alice Doe', department: 'Design', role: 'manager', status: 'Late', checkIn: '09:10 AM' },
        { id: 'EMP004', name: 'Chris Lee', department: 'Marketing', role: 'employee', status: 'Present', checkIn: '08:59 AM' },
    ]
};

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Allows parsing of request body

// --- MOCK CONNECTION (for architectural completeness) ---
app.get('/', (req, res) => {
    res.send('Attendance API Mock Server is running. (Database connection skipped for deployment ease)');
});

// Mocking Mongoose Schemas (Defining structure without connecting DB)
const UserSchema = new mongoose.Schema({ /* ... your user fields ... */ });
const UserModel = mongoose.model('User', UserSchema, 'users');

const AttendanceSchema = new mongoose.Schema({ /* ... your attendance fields ... */ });
const AttendanceModel = mongoose.model('Attendance', AttendanceSchema, 'attendance');


// --- 2. API ENDPOINTS (MOCK RESPONSES) ---

// #################################################
// 1. AUTH ENDPOINTS
// #################################################
app.post('/api/auth/register', (req, res) => {
    // In a real app: Hash password, save user
    // Here: Just simulate success
    res.status(201).json({ message: 'User registered successfully (Mock)', user: { id: 'NEW', role: req.body.role || 'employee' } });
});

app.post('/api/auth/login', (req, res) => {
    // In a real app: Verify credentials, generate JWT
    // Here: Mock a successful login with a token
    const role = req.body.email.includes('manager') ? 'manager' : 'employee';
    res.status(200).json({ message: 'Login successful (Mock)', token: 'mock-jwt-token', role: role });
});

app.get('/api/auth/me', (req, res) => {
    // In a real app: Use token to lookup user
    // Here: Return a mock user object
    res.status(200).json({
        id: 'EMP001',
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        role: 'employee',
        department: 'Engineering',
        employeeId: 'EMP001'
    });
});

// #################################################
// 2. ATTENDANCE (EMPLOYEE) ENDPOINTS
// #################################################

// POST /api/attendance/checkin - Check in
app.post('/api/attendance/checkin', (req, res) => {
    // Simulate check-in success
    res.status(200).json({ message: 'Checked in successfully!', record: mockData.todayStatus });
});

// POST /api/attendance/checkout - Check out
app.post('/api/attendance/checkout', (req, res) => {
    // Simulate check-out success
    res.status(200).json({ message: 'Checked out successfully!', record: { ...mockData.todayStatus, checkOutTime: '05:00 PM', status: 'Present' } });
});

// GET /api/attendance/my-history - My attendance history
app.get('/api/attendance/my-history', (req, res) => {
    res.status(200).json(mockData.attendanceHistory);
});

// GET /api/attendance/my-summary - Monthly summary (Stats Cards)
app.get('/api/attendance/my-summary', (req, res) => {
    // Frontend is using mockStats from the data structure, this endpoint provides it.
    res.status(200).json(mockData.employeeStats);
});

// GET /api/attendance/today - Today's status (Hero section)
app.get('/api/attendance/today', (req, res) => {
    res.status(200).json(mockData.todayStatus);
});

// #################################################
// 3. ATTENDANCE (MANAGER) ENDPOINTS
// #################################################

// GET /api/attendance/all - All employees
app.get('/api/attendance/all', (req, res) => {
    res.status(200).json(mockData.allEmployees);
});

// GET /api/attendance/today-status - Who's present today
app.get('/api/attendance/today-status', (req, res) => {
    // Same as /api/attendance/all, but filtered for 'Present', 'Late', 'Checked In' in a real app
    res.status(200).json(mockData.allEmployees.filter(e => e.status !== 'Absent'));
});

// GET /api/attendance/employee/:id - Specific employee
app.get('/api/attendance/employee/:id', (req, res) => {
    const employee = mockData.allEmployees.find(e => e.id === req.params.id);
    if (employee) {
        // Return employee details + their history (mocked)
        return res.status(200).json({ ...employee, history: mockData.attendanceHistory });
    }
    res.status(404).json({ message: 'Employee not found' });
});

// GET /api/attendance/summary - Team summary (For manager stats)
app.get('/api/attendance/summary', (req, res) => {
    // This provides the detailed department breakdown
    res.status(200).json(mockData.managerStats.deptSummary);
});

// GET /api/attendance/export - Export CSV (Mocking a file generation)
app.get('/api/attendance/export', (req, res) => {
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="attendance_export.csv"');
    res.status(200).send('Date,CheckIn,CheckOut,Status\n2025-11-30,08:55 AM,05:05 PM,Present\n...');
});


// #################################################
// 4. DASHBOARD ENDPOINTS
// #################################################

// GET /api/dashboard/employee - Employee stats
app.get('/api/dashboard/employee', (req, res) => {
    // Returns the same data as /api/attendance/my-summary, focused on high-level stats
    res.status(200).json(mockData.employeeStats);
});

// GET /api/dashboard/manager - Manager stats
app.get('/api/dashboard/manager', (req, res) => {
    // Returns the overall summary and department breakdown for the manager dashboard
    res.status(200).json(mockData.managerStats);
});


// --- Start Server ---
app.listen(PORT, () => {
    console.log(`🚀 Mock Backend Server running on http://localhost:${PORT}`);
    console.log(`💡 NOTE: This server is not connected to the frontend and does not use a database.`);
});