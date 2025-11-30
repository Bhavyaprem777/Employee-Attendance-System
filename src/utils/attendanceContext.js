// utils/attendanceContext.js
import { createContext, useContext, useState, useEffect } from 'react';
import { recentAttendance as initialAttendance } from '../data/mockData';

const AttendanceContext = createContext();

export const useAttendance = () => {
  const context = useContext(AttendanceContext);
  if (!context) throw new Error('useAttendance must be used within AttendanceProvider');
  return context;
};

export const AttendanceProvider = ({ children }) => {
  const [attendanceData, setAttendanceData] = useState(initialAttendance);
  const [todayAttendance, setTodayAttendance] = useState(null);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('attendanceData');
    if (saved) {
      const parsed = JSON.parse(saved);
      setAttendanceData(parsed);
      const today = parsed.find(a => a.date === '2025-11-30');
      setTodayAttendance(today);
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (attendanceData.length > 0) {
      localStorage.setItem('attendanceData', JSON.stringify(attendanceData));
    }
  }, [attendanceData]);

  // Listen for storage changes from other tabs
  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('attendanceData');
      if (saved) {
        const parsed = JSON.parse(saved);
        setAttendanceData(parsed);
        const today = parsed.find(a => a.date === '2025-11-30');
        setTodayAttendance(today);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const updateTodayAttendance = (updatedAttendance) => {
    const updatedData = attendanceData.map(record => 
      record.date === '2025-11-30' ? updatedAttendance : record
    );
    setAttendanceData(updatedData);
    setTodayAttendance(updatedAttendance);
  };

  return (
    <AttendanceContext.Provider value={{
      todayAttendance,
      attendanceData,
      updateTodayAttendance
    }}>
      {children}
    </AttendanceContext.Provider>
  );
};
