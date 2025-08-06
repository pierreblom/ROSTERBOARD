export interface Employee {
  id: number;
  name: string;
  code: string;
}

export interface Shift {
  id: number;
  name: string;
  start_time: string;
  end_time: string;
  color?: string;
}

export interface Assignment {
  id: number;
  employee_id: number;
  shift_id: number;
  date: string;
  status?: 'scheduled' | 'completed' | 'cancelled';
}

export interface EmployeeLine {
  employee: Employee;
  assignments: Assignment[];
}

export interface ShiftLine {
  shift: Shift;
  assignments: Assignment[];
}

export interface RosterboardData {
  employees: Employee[];
  shifts: Shift[];
  assignments: Assignment[];
  flexRequests: any[];
  employeeLines: EmployeeLine[];
  shiftLines: ShiftLine[];
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
} 