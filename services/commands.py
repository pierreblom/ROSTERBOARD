import pandas as pd
import os
from typing import Dict, List, Any, Optional
from models import AssignmentCreate, AssignmentUpdate, Employee, Shift, FlexRequest

class RosterboardError(Exception):
    """Custom exception for Rosterboard operations"""
    pass

class ValidationError(RosterboardError):
    """Exception raised for validation errors"""
    pass

class NotFoundError(RosterboardError):
    """Exception raised when a resource is not found"""
    pass

class DuplicateError(RosterboardError):
    """Exception raised when trying to create a duplicate resource"""
    pass

class RosterboardCommands:
    """Service to handle write operations on CSV files"""
    
    def __init__(self, data_dir: str = "data"):
        self.data_dir = data_dir
        os.makedirs(data_dir, exist_ok=True)
    
    def _get_next_id(self, file_path: str) -> int:
        """Get the next available ID for a CSV file"""
        if os.path.exists(file_path):
            df = pd.read_csv(file_path)
            if not df.empty and 'id' in df.columns:
                return df['id'].max() + 1
        return 1
    
    def create_assignment(self, assignment_data: AssignmentCreate) -> Dict[str, Any]:
        """Create a new assignment"""
        try:
            file_path = os.path.join(self.data_dir, "assignments.csv")
            
            # Validate employee exists
            employee_path = os.path.join(self.data_dir, "employees.csv")
            if os.path.exists(employee_path):
                employees_df = pd.read_csv(employee_path)
                if assignment_data.employee_id not in employees_df['id'].values:
                    raise NotFoundError(f"Employee with ID {assignment_data.employee_id} not found")
            
            # Validate shift exists
            shift_path = os.path.join(self.data_dir, "shifts.csv")
            if os.path.exists(shift_path):
                shifts_df = pd.read_csv(shift_path)
                if assignment_data.shift_id not in shifts_df['id'].values:
                    raise NotFoundError(f"Shift with ID {assignment_data.shift_id} not found")
            
            # Check for duplicate assignment
            if os.path.exists(file_path):
                df = pd.read_csv(file_path)
                duplicate = df[
                    (df['employee_id'] == assignment_data.employee_id) &
                    (df['shift_id'] == assignment_data.shift_id) &
                    (df['date'] == assignment_data.date)
                ]
                if not duplicate.empty:
                    raise DuplicateError(f"Assignment already exists for employee {assignment_data.employee_id} on shift {assignment_data.shift_id} for date {assignment_data.date}")
            
            # Get next ID
            next_id = self._get_next_id(file_path)
            
            # Create new assignment
            new_assignment = {
                "id": next_id,
                "employee_id": assignment_data.employee_id,
                "shift_id": assignment_data.shift_id,
                "date": assignment_data.date,
                "status": assignment_data.status,
                "unit_id": assignment_data.unit_id,
                "period_id": assignment_data.period_id
            }
            
            # Read existing data or create new DataFrame
            if os.path.exists(file_path):
                df = pd.read_csv(file_path)
            else:
                df = pd.DataFrame(columns=["id", "employee_id", "shift_id", "date", "status", "unit_id", "period_id"])
            
            # Add new assignment
            df = pd.concat([df, pd.DataFrame([new_assignment])], ignore_index=True)
            
            # Save to CSV
            df.to_csv(file_path, index=False)
            
            return new_assignment
            
        except (NotFoundError, DuplicateError):
            raise
        except Exception as e:
            raise RosterboardError(f"Failed to create assignment: {str(e)}")
    
    def update_assignment(self, assignment_id: int, update_data: AssignmentUpdate) -> Dict[str, Any]:
        """Update an existing assignment"""
        file_path = os.path.join(self.data_dir, "assignments.csv")
        
        if not os.path.exists(file_path):
            raise NotFoundError(f"Assignment with ID {assignment_id} not found")
        
        df = pd.read_csv(file_path)
        assignment_index = df[df['id'] == assignment_id].index
        
        if assignment_index.empty:
            raise NotFoundError(f"Assignment with ID {assignment_id} not found")
        
        # Update fields if provided
        if update_data.employee_id is not None:
            df.loc[assignment_index[0], 'employee_id'] = update_data.employee_id
        if update_data.shift_id is not None:
            df.loc[assignment_index[0], 'shift_id'] = update_data.shift_id
        if update_data.date is not None:
            df.loc[assignment_index[0], 'date'] = update_data.date
        if update_data.status is not None:
            df.loc[assignment_index[0], 'status'] = update_data.status
        if update_data.unit_id is not None:
            df.loc[assignment_index[0], 'unit_id'] = update_data.unit_id
        if update_data.period_id is not None:
            df.loc[assignment_index[0], 'period_id'] = update_data.period_id
        
        # Save updated data
        df.to_csv(file_path, index=False)
        
        # Return updated assignment
        return df.loc[assignment_index[0]].to_dict()
    
    def delete_assignment(self, assignment_id: int) -> None:
        """Delete an assignment"""
        file_path = os.path.join(self.data_dir, "assignments.csv")
        
        if not os.path.exists(file_path):
            raise NotFoundError(f"Assignment with ID {assignment_id} not found")
        
        df = pd.read_csv(file_path)
        assignment_index = df[df['id'] == assignment_id].index
        
        if assignment_index.empty:
            raise NotFoundError(f"Assignment with ID {assignment_id} not found")
        
        # Remove the assignment
        df = df.drop(assignment_index[0])
        df.to_csv(file_path, index=False)
    
    def create_employee(self, name: str, code: str, unit_id: int) -> Dict[str, Any]:
        """Create a new employee"""
        try:
            file_path = os.path.join(self.data_dir, "employees.csv")
            
            # Check for duplicate employee code
            if os.path.exists(file_path):
                df = pd.read_csv(file_path)
                if code in df['code'].values:
                    raise DuplicateError(f"Employee with code {code} already exists")
            
            # Get next ID
            next_id = self._get_next_id(file_path)
            
            # Create new employee
            new_employee = {
                "id": next_id,
                "name": name,
                "code": code,
                "unit_id": unit_id
            }
            
            # Read existing data or create new DataFrame
            if os.path.exists(file_path):
                df = pd.read_csv(file_path)
            else:
                df = pd.DataFrame(columns=["id", "name", "code", "unit_id"])
            
            # Add new employee
            df = pd.concat([df, pd.DataFrame([new_employee])], ignore_index=True)
            
            # Save to CSV
            df.to_csv(file_path, index=False)
            
            return new_employee
            
        except DuplicateError:
            raise
        except Exception as e:
            raise RosterboardError(f"Failed to create employee: {str(e)}")
    
    def create_shift(self, name: str, start_time: str, end_time: str, color: Optional[str] = None, unit_id: int = None) -> Dict[str, Any]:
        """Create a new shift"""
        try:
            file_path = os.path.join(self.data_dir, "shifts.csv")
            
            # Check for duplicate shift name
            if os.path.exists(file_path):
                df = pd.read_csv(file_path)
                if name in df['name'].values:
                    raise DuplicateError(f"Shift with name {name} already exists")
            
            # Get next ID
            next_id = self._get_next_id(file_path)
            
            # Create new shift
            new_shift = {
                "id": next_id,
                "name": name,
                "start_time": start_time,
                "end_time": end_time,
                "color": color,
                "unit_id": unit_id
            }
            
            # Read existing data or create new DataFrame
            if os.path.exists(file_path):
                df = pd.read_csv(file_path)
            else:
                df = pd.DataFrame(columns=["id", "name", "start_time", "end_time", "color", "unit_id"])
            
            # Add new shift
            df = pd.concat([df, pd.DataFrame([new_shift])], ignore_index=True)
            
            # Save to CSV
            df.to_csv(file_path, index=False)
            
            return new_shift
            
        except DuplicateError:
            raise
        except Exception as e:
            raise RosterboardError(f"Failed to create shift: {str(e)}")
    
    def create_flex_request(self, employee_id: int, shift_id: int, date: str, 
                           request_type: str, reason: Optional[str] = None, unit_id: int = None, period_id: int = None) -> Dict[str, Any]:
        """Create a new flex request"""
        try:
            file_path = os.path.join(self.data_dir, "flex_requests.csv")
            
            # Validate employee exists
            employee_path = os.path.join(self.data_dir, "employees.csv")
            if os.path.exists(employee_path):
                employees_df = pd.read_csv(employee_path)
                if employee_id not in employees_df['id'].values:
                    raise NotFoundError(f"Employee with ID {employee_id} not found")
            
            # Validate shift exists
            shift_path = os.path.join(self.data_dir, "shifts.csv")
            if os.path.exists(shift_path):
                shifts_df = pd.read_csv(shift_path)
                if shift_id not in shifts_df['id'].values:
                    raise NotFoundError(f"Shift with ID {shift_id} not found")
            
            # Get next ID
            next_id = self._get_next_id(file_path)
            
            # Create new flex request
            new_request = {
                "id": next_id,
                "employee_id": employee_id,
                "shift_id": shift_id,
                "date": date,
                "request_type": request_type,
                "status": "pending",
                "reason": reason,
                "unit_id": unit_id,
                "period_id": period_id
            }
            
            # Read existing data or create new DataFrame
            if os.path.exists(file_path):
                df = pd.read_csv(file_path)
            else:
                df = pd.DataFrame(columns=["id", "employee_id", "shift_id", "date", "request_type", "status", "reason", "unit_id", "period_id"])
            
            # Add new flex request
            df = pd.concat([df, pd.DataFrame([new_request])], ignore_index=True)
            
            # Save to CSV
            df.to_csv(file_path, index=False)
            
            return new_request
            
        except NotFoundError:
            raise
        except Exception as e:
            raise RosterboardError(f"Failed to create flex request: {str(e)}")
    
    def update_flex_request_status(self, request_id: int, status: str) -> Dict[str, Any]:
        """Update flex request status"""
        file_path = os.path.join(self.data_dir, "flex_requests.csv")
        
        if not os.path.exists(file_path):
            raise NotFoundError(f"Flex request with ID {request_id} not found")
        
        df = pd.read_csv(file_path)
        request_index = df[df['id'] == request_id].index
        
        if request_index.empty:
            raise NotFoundError(f"Flex request with ID {request_id} not found")
        
        # Update status
        df.loc[request_index[0], 'status'] = status
        
        # Save updated data
        df.to_csv(file_path, index=False)
        
        # Return updated request
        return df.loc[request_index[0]].to_dict() 