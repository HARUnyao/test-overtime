
export interface WorkLog {
  id: string;
  date: string;
  checkIn: string;
  checkOut: string;
  breakMinutes: number;
  description: string;
  totalMinutes: number;
  overtimeMinutes: number;
}

export interface UserProfile {
  name: string;
  role: string;
  baseWorkHours: number; // Daily standard work hours, e.g., 8
  monthlyLimit: number; // e.g., 45 hours
}

export interface SummaryStats {
  totalWorkedThisMonth: number;
  totalOvertimeThisMonth: number;
  averageOvertimePerDay: number;
  remainingLimit: number;
}
