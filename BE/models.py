from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime, date

class Unit(BaseModel):
    id: int
    name: str
    code: str
    
    class Config:
        from_attributes = True

class Period(BaseModel):
    id: int
    unit_id: int
    year: int
    number: int
    start_date: str  # Format: YYYY-MM-DD
    end_date: str    # Format: YYYY-MM-DD
    
    class Config:
        from_attributes = True

class Employee(BaseModel):
    id: int
    name: str
    code: str
    unit_id: int
    
    class Config:
        from_attributes = True

class Shift(BaseModel):
    id: int
    name: str
    start_time: str
    end_time: str
    color: Optional[str] = None
    unit_id: int
    
    class Config:
        from_attributes = True

class Assignment(BaseModel):
    id: int
    employee_id: int
    shift_id: int
    date: str  # Format: YYYY-MM-DD
    status: str = "assigned"  # assigned, requested, approved, rejected
    unit_id: int
    period_id: int
    
    class Config:
        from_attributes = True

class FlexRequest(BaseModel):
    id: int
    employee_id: int
    shift_id: int
    date: str
    request_type: str  # swap, time_off, etc.
    status: str = "pending"  # pending, approved, rejected
    reason: Optional[str] = None
    unit_id: int
    period_id: int
    
    class Config:
        from_attributes = True

class Scope(BaseModel):
    unit_id: int
    period: Period

class RosterboardData(BaseModel):
    scope: Scope
    employees: List[Employee]
    shifts: List[Shift]
    assignments: List[Assignment]
    flex_requests: Optional[List[FlexRequest]] = []

class AssignmentCreate(BaseModel):
    employee_id: int
    shift_id: int
    date: str
    status: str = "assigned"
    unit_id: int
    period_id: int

class AssignmentUpdate(BaseModel):
    employee_id: Optional[int] = None
    shift_id: Optional[int] = None
    date: Optional[str] = None
    status: Optional[str] = None
    unit_id: Optional[int] = None
    period_id: Optional[int] = None

class Command(BaseModel):
    type: str  # create_assignment, update_assignment, delete_assignment, etc.
    data: dict
    unit_id: int
    period_id: int 