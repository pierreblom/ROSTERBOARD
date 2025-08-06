import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Employee, Shift, Assignment, EmployeeLine, ShiftLine } from '@/types';

interface RosterboardState {
  employees: Employee[];
  shifts: Shift[];
  assignments: Assignment[];
  employeeLines: EmployeeLine[];
  shiftLines: ShiftLine[];
  loading: boolean;
  error: string | null;
}

const initialState: RosterboardState = {
  employees: [],
  shifts: [],
  assignments: [],
  employeeLines: [],
  shiftLines: [],
  loading: false,
  error: null,
};

const rosterboardSlice = createSlice({
  name: 'rosterboard',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setRosterboardData: (state, action: PayloadAction<{
      employees: Employee[];
      shifts: Shift[];
      assignments: Assignment[];
      employeeLines: EmployeeLine[];
      shiftLines: ShiftLine[];
    }>) => {
      state.employees = action.payload.employees;
      state.shifts = action.payload.shifts;
      state.assignments = action.payload.assignments;
      state.employeeLines = action.payload.employeeLines;
      state.shiftLines = action.payload.shiftLines;
      state.loading = false;
      state.error = null;
    },
    addAssignment: (state, action: PayloadAction<Assignment>) => {
      state.assignments.push(action.payload);
      // Update employee lines and shift lines accordingly
      // This is a simplified version - you might want to add more complex logic
    },
    updateAssignment: (state, action: PayloadAction<Assignment>) => {
      const index = state.assignments.findIndex(a => a.id === action.payload.id);
      if (index !== -1) {
        state.assignments[index] = action.payload;
      }
    },
    removeAssignment: (state, action: PayloadAction<number>) => {
      state.assignments = state.assignments.filter(a => a.id !== action.payload);
    },
  },
});

export const {
  setLoading,
  setError,
  setRosterboardData,
  addAssignment,
  updateAssignment,
  removeAssignment,
} = rosterboardSlice.actions;

export default rosterboardSlice.reducer; 