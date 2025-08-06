from fastapi import FastAPI, HTTPException, Depends, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import pandas as pd
from typing import List, Dict, Any, Optional
import os
import sys
import os
import jwt
from datetime import datetime, timedelta
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from services.builder import RosterboardBuilder
from services.commands import RosterboardCommands, RosterboardError, NotFoundError, ValidationError, DuplicateError
from models import AssignmentCreate, AssignmentUpdate, Command

app = FastAPI(title="Rosterboard API", version="1.0.0")

# Add CORS middleware for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Next.js default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# JWT Configuration
SECRET_KEY = "your-secret-key-change-in-production"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

security = HTTPBearer()

# Initialize services
builder = RosterboardBuilder(data_dir="../data")
commands = RosterboardCommands(data_dir="../data")

# Ensure data directory exists
os.makedirs("../data", exist_ok=True)

# Authentication functions
def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise HTTPException(status_code=401, detail="Invalid token")
        return username
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token has expired")
    except jwt.JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

def get_current_admin_user(username: str = Depends(verify_token)):
    try:
        employees_df = pd.read_csv("../data/employees.csv")
        # Convert is_admin column to boolean
        employees_df['is_admin'] = employees_df['is_admin'].astype(bool)
        
        user = employees_df[employees_df['username'] == username].iloc[0]
        if not user['is_admin']:
            raise HTTPException(status_code=403, detail="Access denied. Admin privileges required.")
        return user.to_dict()
    except (IndexError, KeyError):
        raise HTTPException(status_code=401, detail="User not found")

# Login endpoint
@app.post("/api/auth/login")
def login(username: str = Form(...), password: str = Form(...)):
    """Login endpoint for admin users"""
    try:
        employees_df = pd.read_csv("../data/employees.csv")
        # Convert is_admin column to boolean
        employees_df['is_admin'] = employees_df['is_admin'].astype(bool)
        
        user = employees_df[
            (employees_df['username'] == username) & 
            (employees_df['password'] == password) &
            (employees_df['is_admin'] == True)
        ]
        
        if user.empty:
            raise HTTPException(status_code=401, detail="Invalid credentials or not an admin")
        
        user_data = user.iloc[0].to_dict()
        access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = create_access_token(
            data={"sub": username}, expires_delta=access_token_expires
        )
        
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": user_data['id'],
                "name": user_data['name'],
                "username": user_data['username'],
                "unit_id": user_data['unit_id']
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Login error: {str(e)}")

@app.get("/api/auth/me")
def get_current_user(current_user: dict = Depends(get_current_admin_user)):
    """Get current authenticated user info"""
    return {
        "id": current_user['id'],
        "name": current_user['name'],
        "username": current_user['username'],
        "unit_id": current_user['unit_id']
    }

@app.get("/")
def read_root():
    return {"message": "Rosterboard API is running"}

# New API endpoints following README2.md structure
@app.get("/api/units")
def get_units():
    """Get all units"""
    try:
        units = builder.load_units()
        return {"units": units}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error reading units: {str(e)}")

@app.get("/api/units/{unit_id}/periods")
def get_periods_for_unit(unit_id: int):
    """Get all periods for a specific unit"""
    try:
        periods = builder.load_periods()
        unit_periods = [p for p in periods if p.get("unit_id") == unit_id]
        return {"periods": unit_periods}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error reading periods: {str(e)}")

@app.get("/api/units/{unit_id}/period/{period_id}/data")
def get_rosterboard_data(unit_id: int, period_id: int):
    """Get rosterboard data for a specific unit and period"""
    try:
        return builder.build_rosterboard_data(unit_id, period_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error reading data: {str(e)}")

@app.post("/api/units/{unit_id}/period/{period_id}/commands")
def process_commands(unit_id: int, period_id: int, commands: List[Command]):
    """Process batch commands for a specific unit and period"""
    try:
        results = []
        for command in commands:
            # Validate command belongs to the correct unit and period
            if command.unit_id != unit_id or command.period_id != period_id:
                raise ValidationError(f"Command unit_id/period_id mismatch")
            
            # Process the command based on type
            if command.type == "create_assignment":
                result = commands.create_assignment(AssignmentCreate(**command.data))
                results.append({"type": command.type, "success": True, "data": result})
            elif command.type == "update_assignment":
                result = commands.update_assignment(command.data.get("id"), AssignmentUpdate(**command.data))
                results.append({"type": command.type, "success": True, "data": result})
            elif command.type == "delete_assignment":
                result = commands.delete_assignment(command.data.get("id"))
                results.append({"type": command.type, "success": True, "data": result})
            else:
                results.append({"type": command.type, "success": False, "error": "Unknown command type"})
        
        return {"results": results}
    except ValidationError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except NotFoundError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except RosterboardError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Unexpected error processing commands: {str(e)}")

# Legacy endpoints for backward compatibility
@app.get("/rosterboard/data")
def get_rosterboard_data_legacy():
    """Get all rosterboard data from CSV files (legacy endpoint)"""
    try:
        return builder.build_rosterboard_data()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error reading data: {str(e)}")

@app.get("/employees")
def get_employees():
    """Get all employees"""
    try:
        employees = builder.load_employees()
        return {"employees": employees}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error reading employees: {str(e)}")

@app.get("/shifts")
def get_shifts():
    """Get all shifts"""
    try:
        shifts = builder.load_shifts()
        return {"shifts": shifts}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error reading shifts: {str(e)}")

@app.get("/assignments")
def get_assignments():
    """Get all assignments"""
    try:
        assignments = builder.load_assignments()
        return {"assignments": assignments}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error reading assignments: {str(e)}")

@app.get("/flex-requests")
def get_flex_requests():
    """Get all flex requests"""
    try:
        flex_requests = builder.load_flex_requests()
        return {"flex_requests": flex_requests}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error reading flex requests: {str(e)}")

# POST endpoints for creating data
@app.post("/assignments")
def create_assignment(assignment: AssignmentCreate):
    """Create a new assignment"""
    try:
        new_assignment = commands.create_assignment(assignment)
        return {"assignment": new_assignment, "message": "Assignment created successfully"}
    except NotFoundError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except DuplicateError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except ValidationError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except RosterboardError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Unexpected error creating assignment: {str(e)}")

@app.post("/employees")
def create_employee(name: str, code: str, unit_id: int):
    """Create a new employee"""
    try:
        new_employee = commands.create_employee(name, code, unit_id)
        return {"employee": new_employee, "message": "Employee created successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error creating employee: {str(e)}")

@app.post("/shifts")
def create_shift(name: str, start_time: str, end_time: str, color: str = None, unit_id: int = None):
    """Create a new shift"""
    try:
        new_shift = commands.create_shift(name, start_time, end_time, color, unit_id)
        return {"shift": new_shift, "message": "Shift created successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error creating shift: {str(e)}")

@app.post("/flex-requests")
def create_flex_request(employee_id: int, shift_id: int, date: str, 
                       request_type: str, reason: str = None, unit_id: int = None, period_id: int = None):
    """Create a new flex request"""
    try:
        new_request = commands.create_flex_request(employee_id, shift_id, date, request_type, reason, unit_id, period_id)
        return {"flex_request": new_request, "message": "Flex request created successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error creating flex request: {str(e)}")

# PUT endpoints for updating data
@app.put("/assignments/{assignment_id}")
def update_assignment(assignment_id: int, update_data: AssignmentUpdate):
    """Update an assignment"""
    try:
        updated_assignment = commands.update_assignment(assignment_id, update_data)
        return {"assignment": updated_assignment, "message": "Assignment updated successfully"}
    except NotFoundError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except ValidationError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error updating assignment: {str(e)}")

@app.put("/flex-requests/{request_id}/status")
def update_flex_request_status(request_id: int, status: str):
    """Update flex request status"""
    try:
        updated_request = commands.update_flex_request_status(request_id, status)
        return {"flex_request": updated_request, "message": "Flex request status updated successfully"}
    except NotFoundError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error updating flex request status: {str(e)}")

# DELETE endpoints
@app.delete("/assignments/{assignment_id}")
def delete_assignment(assignment_id: int):
    """Delete an assignment"""
    try:
        commands.delete_assignment(assignment_id)
        return {"message": "Assignment deleted successfully"}
    except NotFoundError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error deleting assignment: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000) 