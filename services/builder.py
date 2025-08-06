import pandas as pd
import os
from typing import Dict, List, Any
from models import Employee, Shift, Assignment, FlexRequest, Unit, Period, Scope, RosterboardData

class RosterboardBuilder:
    """Service to build rosterboard data from CSV files"""
    
    def __init__(self, data_dir: str = "data"):
        self.data_dir = data_dir
    
    def load_units(self) -> List[Dict[str, Any]]:
        """Load units from CSV file"""
        file_path = os.path.join(self.data_dir, "units.csv")
        if os.path.exists(file_path):
            df = pd.read_csv(file_path)
            return df.to_dict(orient="records")
        return []
    
    def load_periods(self) -> List[Dict[str, Any]]:
        """Load periods from CSV file"""
        file_path = os.path.join(self.data_dir, "periods.csv")
        if os.path.exists(file_path):
            df = pd.read_csv(file_path)
            return df.to_dict(orient="records")
        return []
    
    def load_employees(self, unit_id: int = None) -> List[Dict[str, Any]]:
        """Load employees from CSV file, optionally filtered by unit_id"""
        file_path = os.path.join(self.data_dir, "employees.csv")
        if os.path.exists(file_path):
            df = pd.read_csv(file_path)
            if unit_id is not None:
                df = df[df['unit_id'] == unit_id]
            return df.to_dict(orient="records")
        return []
    
    def load_shifts(self, unit_id: int = None) -> List[Dict[str, Any]]:
        """Load shifts from CSV file, optionally filtered by unit_id"""
        file_path = os.path.join(self.data_dir, "shifts.csv")
        if os.path.exists(file_path):
            df = pd.read_csv(file_path)
            if unit_id is not None:
                df = df[df['unit_id'] == unit_id]
            return df.to_dict(orient="records")
        return []
    
    def load_assignments(self, unit_id: int = None, period_id: int = None) -> List[Dict[str, Any]]:
        """Load assignments from CSV file, optionally filtered by unit_id and period_id"""
        file_path = os.path.join(self.data_dir, "assignments.csv")
        if os.path.exists(file_path):
            df = pd.read_csv(file_path)
            if unit_id is not None:
                df = df[df['unit_id'] == unit_id]
            if period_id is not None:
                df = df[df['period_id'] == period_id]
            return df.to_dict(orient="records")
        return []
    
    def load_flex_requests(self, unit_id: int = None, period_id: int = None) -> List[Dict[str, Any]]:
        """Load flex requests from CSV file, optionally filtered by unit_id and period_id"""
        file_path = os.path.join(self.data_dir, "flex_requests.csv")
        if os.path.exists(file_path):
            df = pd.read_csv(file_path)
            if unit_id is not None:
                df = df[df['unit_id'] == unit_id]
            if period_id is not None:
                df = df[df['period_id'] == period_id]
            return df.to_dict(orient="records")
        return []
    
    def build_rosterboard_data(self, unit_id: int = None, period_id: int = None) -> Dict[str, Any]:
        """Build complete rosterboard data structure for a specific unit and period"""
        # Load scope data
        units = self.load_units()
        periods = self.load_periods()
        
        # Find the specific unit and period
        unit = next((u for u in units if u.get("id") == unit_id), None) if unit_id else None
        period = next((p for p in periods if p.get("id") == period_id), None) if period_id else None
        
        # Load filtered data
        employees = self.load_employees(unit_id)
        shifts = self.load_shifts(unit_id)
        assignments = self.load_assignments(unit_id, period_id)
        flex_requests = self.load_flex_requests(unit_id, period_id)
        
        # Create scope
        scope = {
            "unit_id": unit_id,
            "period": period
        } if unit_id and period else None
        
        # Create normalized data structure
        employee_lines = self._create_employee_lines(employees, assignments)
        shift_lines = self._create_shift_lines(shifts, assignments)
        
        return {
            "scope": scope,
            "employees": employees,
            "shifts": shifts,
            "assignments": assignments,
            "flexRequests": flex_requests,
            "employeeLines": employee_lines,
            "shiftLines": shift_lines
        }
    
    def _create_employee_lines(self, employees: List[Dict], assignments: List[Dict]) -> List[Dict]:
        """Create employee lines with their assignments"""
        employee_lines = []
        
        for employee in employees:
            employee_assignments = [
                assignment for assignment in assignments 
                if assignment.get("employee_id") == employee.get("id")
            ]
            
            employee_lines.append({
                "employee": employee,
                "assignments": employee_assignments
            })
        
        return employee_lines
    
    def _create_shift_lines(self, shifts: List[Dict], assignments: List[Dict]) -> List[Dict]:
        """Create shift lines with their assignments"""
        shift_lines = []
        
        for shift in shifts:
            shift_assignments = [
                assignment for assignment in assignments 
                if assignment.get("shift_id") == shift.get("id")
            ]
            
            shift_lines.append({
                "shift": shift,
                "assignments": shift_assignments
            })
        
        return shift_lines
    
    def get_assignments_by_date_range(self, start_date: str, end_date: str, unit_id: int = None, period_id: int = None) -> List[Dict]:
        """Get assignments within a date range, optionally filtered by unit_id and period_id"""
        assignments = self.load_assignments(unit_id, period_id)
        
        filtered_assignments = [
            assignment for assignment in assignments
            if start_date <= assignment.get("date", "") <= end_date
        ]
        
        return filtered_assignments 