import { RosterboardData, Assignment, ApiResponse, Employee, Shift } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

interface Unit {
  id: number;
  name: string;
  code: string;
}

interface Period {
  id: number;
  unit_id: number;
  year: number;
  number: number;
  start_date: string;
  end_date: string;
}

interface Command {
  type: string;
  data: any;
  unit_id: number;
  period_id: number;
}

class RosterboardAPI {
  private baseURL: string;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  private getAuthHeaders(): Record<string, string> {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    return token ? { 'Authorization': `Bearer ${token}` } : {};
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const authHeaders = this.getAuthHeaders();
    
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders,
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      if (response.status === 401) {
        // Token expired or invalid, redirect to login
        if (typeof window !== 'undefined') {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/';
        }
      }
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  // Authentication endpoints
  async login(username: string, password: string): Promise<any> {
    const response = await fetch(`${this.baseURL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({ username, password }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Login failed');
    }

    return response.json();
  }

  async getCurrentUser(): Promise<any> {
    return this.request<any>('/api/auth/me');
  }

  // New API endpoints following README2.md structure
  async getUnits(): Promise<{ units: Unit[] }> {
    return this.request<{ units: Unit[] }>('/api/units');
  }

  async getPeriodsForUnit(unitId: number): Promise<{ periods: Period[] }> {
    return this.request<{ periods: Period[] }>(`/api/units/${unitId}/periods`);
  }

  async getRosterboardDataForUnitPeriod(unitId: number, periodId: number): Promise<RosterboardData> {
    const response = await this.request<any>(`/api/units/${unitId}/period/${periodId}/data`);
    
    console.log('Raw API response:', response);
    
    // Transform the API response to match RosterboardData structure
    const transformedData = {
      employees: response.employees || [],
      shifts: response.shifts || [],
      assignments: response.assignments || [],
      flexRequests: response.flexRequests || [],
      employeeLines: response.employeeLines || [],
      shiftLines: response.shiftLines || [],
    };
    
    console.log('Transformed data:', transformedData);
    
    return transformedData;
  }

  async processCommands(unitId: number, periodId: number, commands: Command[]): Promise<{ results: any[] }> {
    return this.request<{ results: any[] }>(`/api/units/${unitId}/period/${periodId}/commands`, {
      method: 'POST',
      body: JSON.stringify(commands),
    });
  }

  // Legacy endpoints for backward compatibility
  async getRosterboardData(): Promise<RosterboardData> {
    return this.request<RosterboardData>('/rosterboard/data');
  }

  async createAssignment(assignment: Omit<Assignment, 'id'>): Promise<Assignment> {
    return this.request<Assignment>('/assignments', {
      method: 'POST',
      body: JSON.stringify(assignment),
    });
  }

  async updateAssignment(assignment: Assignment): Promise<Assignment> {
    return this.request<Assignment>(`/assignments/${assignment.id}`, {
      method: 'PUT',
      body: JSON.stringify(assignment),
    });
  }

  async deleteAssignment(assignmentId: number): Promise<void> {
    return this.request<void>(`/assignments/${assignmentId}`, {
      method: 'DELETE',
    });
  }

  async getEmployees(): Promise<ApiResponse<Employee[]>> {
    return this.request<ApiResponse<Employee[]>>('/employees');
  }

  async getShifts(): Promise<ApiResponse<Shift[]>> {
    return this.request<ApiResponse<Shift[]>>('/shifts');
  }
}

export const rosterboardAPI = new RosterboardAPI();
export default rosterboardAPI; 