export const mockUser = {
  _id: '1',
  name: 'John Doe',
  email: 'john@company.com',
  employeeId: 'EMP001',
  department: 'Engineering',
  role: 'employee',
  profilePic: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
};

export const mockStats = {
  present: 22,
  absent: 3,
  late: 2,
  halfDay: 1,
  total: 28,
  currentStreak: 5,
  monthlyTarget: 26
};

// 🔥 15 DAYS MOCK DATA - PERFECT FOR DASHBOARD
export const recentAttendance = [
  // TODAY + 14 PREVIOUS DAYS
  { _id: '1', date: '2025-11-30', checkIn: '09:10 AM', checkOut: null, status: 'Checked In' },
  { _id: '2', date: '2025-11-29', checkIn: '09:05 AM', checkOut: '01:30 PM', status: 'Half Day' },
  { _id: '3', date: '2025-11-28', checkIn: '10:15 AM', checkOut: '06:00 PM', status: 'Late' },
  { _id: '4', date: '2025-11-27', checkIn: null, checkOut: null, status: 'Absent' },
  { _id: '5', date: '2025-11-26', checkIn: '09:00 AM', checkOut: '05:45 PM', status: 'Present' },
  { _id: '6', date: '2025-11-25', checkIn: '09:15 AM', checkOut: '06:30 PM', status: 'Present' },
  { _id: '7', date: '2025-11-24', checkIn: '09:20 AM', checkOut: '06:15 PM', status: 'Present' },
  { _id: '8', date: '2025-11-23', checkIn: null, checkOut: null, status: 'Absent' },
  { _id: '9', date: '2025-11-22', checkIn: '09:08 AM', checkOut: '06:25 PM', status: 'Present' },
  { _id: '10', date: '2025-11-21', checkIn: '09:12 AM', checkOut: '06:35 PM', status: 'Present' },
  { _id: '11', date: '2025-11-20', checkIn: '08:55 AM', checkOut: '05:50 PM', status: 'Present' },
  { _id: '12', date: '2025-11-19', checkIn: '09:25 AM', checkOut: '06:20 PM', status: 'Late' },
  { _id: '13', date: '2025-11-18', checkIn: null, checkOut: null, status: 'Absent' },
  { _id: '14', date: '2025-11-17', checkIn: '09:05 AM', checkOut: '06:30 PM', status: 'Present' },
  { _id: '15', date: '2025-11-16', checkIn: '09:10 AM', checkOut: '05:50 PM', status: 'Present' }
];

// Full attendance history (30 days)
export const mockAttendance = [
  ...recentAttendance,
  { _id: '16', date: '2025-11-15', checkIn: '09:18 AM', checkOut: '06:40 PM', status: 'Present' },
  { _id: '17', date: '2025-11-14', checkIn: '09:25 AM', checkOut: '06:20 PM', status: 'Late' },
  { _id: '18', date: '2025-11-13', checkIn: null, checkOut: null, status: 'Absent' },
  { _id: '19', date: '2025-11-12', checkIn: '09:05 AM', checkOut: '06:30 PM', status: 'Present' },
  { _id: '20', date: '2025-11-11', checkIn: '09:10 AM', checkOut: '05:50 PM', status: 'Present' },
  { _id: '21', date: '2025-11-10', checkIn: '08:50 AM', checkOut: '06:00 PM', status: 'Present' },
  { _id: '22', date: '2025-11-09', checkIn: null, checkOut: null, status: 'Absent' },
  { _id: '23', date: '2025-11-08', checkIn: '09:00 AM', checkOut: '05:45 PM', status: 'Present' },
  { _id: '24', date: '2025-11-07', checkIn: '09:15 AM', checkOut: '06:30 PM', status: 'Present' },
  { _id: '25', date: '2025-11-06', checkIn: '10:00 AM', checkOut: '06:00 PM', status: 'Late' },
  { _id: '26', date: '2025-11-05', checkIn: '09:05 AM', checkOut: '01:45 PM', status: 'Half Day' },
  { _id: '27', date: '2025-11-04', checkIn: null, checkOut: null, status: 'Absent' },
  { _id: '28', date: '2025-11-03', checkIn: '09:00 AM', checkOut: '05:55 PM', status: 'Present' },
  { _id: '29', date: '2025-11-02', checkIn: '09:12 AM', checkOut: '06:25 PM', status: 'Present' },
  { _id: '30', date: '2025-11-01', checkIn: '08:58 AM', checkOut: '06:10 PM', status: 'Present' }
];

export const attendanceRules = {
  checkInTime: '09:00 AM',
  checkOutTime: '06:00 PM',
  gracePeriod: '15 minutes',
  lateThreshold: '09:15 AM'
};
