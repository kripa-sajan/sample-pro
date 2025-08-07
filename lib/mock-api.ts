import { Employee, EmployeeResponse, AttendanceStats, WeeklyTrend } from '@/types';
import mockData from './mock-data.json';

export const getEmployees = async (): Promise<EmployeeResponse> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockData as EmployeeResponse;
};

export const getEmployee = async (id: number): Promise<Employee | null> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  const employee = mockData.data.find(emp => emp.id === id);
  return employee || null;
};

export const getAttendanceStats = async (): Promise<AttendanceStats> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const employees = mockData.data;
  const totalEmployees = employees.length;
  const presentToday = employees.filter(emp => emp.check_in !== null).length;
  const workFromHome = employees.filter(emp => emp.is_wfh).length;
  const avgWorkingHours = employees.reduce((sum, emp) => sum + emp.avg_working_hour, 0) / totalEmployees;

  return {
    totalEmployees,
    presentToday,
    workFromHome,
    avgWorkingHours: Math.round(avgWorkingHours * 100) / 100
  };
};

export const getWeeklyTrends = async (): Promise<WeeklyTrend[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // Mock weekly data
  return [
    { day: 'Mon', present: 35, absent: 6 },
    { day: 'Tue', present: 38, absent: 3 },
    { day: 'Wed', present: 32, absent: 9 },
    { day: 'Thu', present: 36, absent: 5 },
    { day: 'Fri', present: 34, absent: 7 },
    { day: 'Sat', present: 20, absent: 21 },
    { day: 'Sun', present: 15, absent: 26 }
  ];
};

export const getPunchHistory = async () => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return mockData.data
    .filter(emp => emp.check_in !== null)
    .map(emp => ({
      id: emp.id,
      name: `${emp.first_name} ${emp.last_name}`,
      checkIn: emp.check_in,
      checkOut: emp.check_out,
      workingHours: emp.avg_working_hour
    }));
};
