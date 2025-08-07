export interface Employee {
  prof_img: string | null;
  first_name: string;
  last_name: string;
  mobile: string;
  role: string | null;
  is_active: boolean;
  biometric_id: string | null;
  email: string;
  id: number;
  is_superuser: boolean;
  gender_display: string;
  gender: string;
  is_whatsapp: boolean;
  is_sms: boolean;
  is_wfh: boolean;
  group: string | null;
  is_below_avg_hours: boolean;
  avg_working_hour: number;
  check_in: string | null;
  check_out: string | null;
}

export interface EmployeeResponse {
  status: number;
  total: number;
  page: number;
  total_page: number;
  success: boolean;
  message: string;
  data: Employee[];
}

export interface AttendanceStats {
  totalEmployees: number;
  presentToday: number;
  workFromHome: number;
  avgWorkingHours: number;
}

export interface WeeklyTrend {
  day: string;
  present: number;
  absent: number;
}

export interface Company {
  id: number;
  company_name: string;
  company_img: string;
  latitude: number;
  longitude: number;
  perimeter: number;
  travel_speed_threshold: number;
  daily_working_hours: number;
  work_summary_interval: string;
  punch_mode: string;
  is_admin: boolean;
}

export interface CompanyResponse {
  success: boolean;
  data: Company;
}
