import pytest
from fastapi.testclient import TestClient
from main import app
import pandas as pd
import os
import tempfile
import shutil

# Create a test client
client = TestClient(app=app)

# Test data
test_employees = [
    {"id": 1, "name": "John Doe", "code": "JD"},
    {"id": 2, "name": "Jane Smith", "code": "JS"},
    {"id": 3, "name": "Bob Johnson", "code": "BJ"}
]

test_shifts = [
    {"id": 1, "name": "Morning", "start_time": "08:00", "end_time": "16:00", "color": "#ff0000"},
    {"id": 2, "name": "Evening", "start_time": "16:00", "end_time": "00:00", "color": "#00ff00"},
    {"id": 3, "name": "Night", "start_time": "00:00", "end_time": "08:00", "color": "#0000ff"}
]

test_assignments = [
    {"id": 1, "employee_id": 1, "shift_id": 1, "date": "2024-01-15", "status": "assigned"},
    {"id": 2, "employee_id": 2, "shift_id": 2, "date": "2024-01-15", "status": "assigned"}
]

@pytest.fixture(scope="function")
def setup_test_data():
    """Setup test data before each test"""
    # Create temporary data directory
    temp_dir = tempfile.mkdtemp()
    original_data_dir = "data"
    
    # Backup original data if it exists
    if os.path.exists(original_data_dir):
        backup_dir = tempfile.mkdtemp()
        shutil.copytree(original_data_dir, backup_dir, dirs_exist_ok=True)
    
    # Create test CSV files
    os.makedirs(temp_dir, exist_ok=True)
    
    # Create test employees.csv
    employees_df = pd.DataFrame(test_employees)
    employees_df.to_csv(f"{temp_dir}/employees.csv", index=False)
    
    # Create test shifts.csv
    shifts_df = pd.DataFrame(test_shifts)
    shifts_df.to_csv(f"{temp_dir}/shifts.csv", index=False)
    
    # Create test assignments.csv
    assignments_df = pd.DataFrame(test_assignments)
    assignments_df.to_csv(f"{temp_dir}/assignments.csv", index=False)
    
    # Create empty flex_requests.csv
    pd.DataFrame(columns=["id", "employee_id", "shift_id", "date", "request_type", "reason", "status"]).to_csv(f"{temp_dir}/flex_requests.csv", index=False)
    
    # Temporarily change the data directory
    import services.builder
    import services.commands
    
    original_builder_data_dir = services.builder.DATA_DIR
    original_commands_data_dir = services.commands.DATA_DIR
    
    services.builder.DATA_DIR = temp_dir
    services.commands.DATA_DIR = temp_dir
    
    yield temp_dir
    
    # Cleanup
    shutil.rmtree(temp_dir)
    services.builder.DATA_DIR = original_builder_data_dir
    services.commands.DATA_DIR = original_commands_data_dir
    
    # Restore original data if it existed
    if os.path.exists(backup_dir):
        shutil.rmtree(original_data_dir, ignore_errors=True)
        shutil.move(backup_dir, original_data_dir)

class TestRootEndpoint:
    def test_read_root(self):
        """Test the root endpoint"""
        response = client.get("/")
        assert response.status_code == 200
        assert response.json() == {"message": "Rosterboard API is running"}

class TestRosterboardData:
    def test_get_rosterboard_data(self, setup_test_data):
        """Test getting all rosterboard data"""
        response = client.get("/rosterboard/data")
        assert response.status_code == 200
        
        data = response.json()
        assert "employees" in data
        assert "shifts" in data
        assert "assignments" in data
        assert "flex_requests" in data
        
        assert len(data["employees"]) == 3
        assert len(data["shifts"]) == 3
        assert len(data["assignments"]) == 2

class TestEmployees:
    def test_get_employees(self, setup_test_data):
        """Test getting all employees"""
        response = client.get("/employees")
        assert response.status_code == 200
        
        data = response.json()
        assert "employees" in data
        assert len(data["employees"]) == 3
        
        # Check first employee
        first_employee = data["employees"][0]
        assert first_employee["name"] == "John Doe"
        assert first_employee["code"] == "JD"
    
    def test_create_employee(self, setup_test_data):
        """Test creating a new employee"""
        response = client.post("/employees", params={"name": "Alice Brown", "code": "AB"})
        assert response.status_code == 200
        
        data = response.json()
        assert "employee" in data
        assert data["employee"]["name"] == "Alice Brown"
        assert data["employee"]["code"] == "AB"
        
        # Verify employee was added to the list
        response = client.get("/employees")
        employees = response.json()["employees"]
        assert len(employees) == 4
        assert any(emp["name"] == "Alice Brown" for emp in employees)

class TestShifts:
    def test_get_shifts(self, setup_test_data):
        """Test getting all shifts"""
        response = client.get("/shifts")
        assert response.status_code == 200
        
        data = response.json()
        assert "shifts" in data
        assert len(data["shifts"]) == 3
        
        # Check first shift
        first_shift = data["shifts"][0]
        assert first_shift["name"] == "Morning"
        assert first_shift["start_time"] == "08:00"
        assert first_shift["end_time"] == "16:00"
    
    def test_create_shift(self, setup_test_data):
        """Test creating a new shift"""
        response = client.post("/shifts", params={
            "name": "Afternoon",
            "start_time": "12:00",
            "end_time": "20:00",
            "color": "#ffff00"
        })
        assert response.status_code == 200
        
        data = response.json()
        assert "shift" in data
        assert data["shift"]["name"] == "Afternoon"
        assert data["shift"]["start_time"] == "12:00"
        assert data["shift"]["end_time"] == "20:00"
        assert data["shift"]["color"] == "#ffff00"

class TestAssignments:
    def test_get_assignments(self, setup_test_data):
        """Test getting all assignments"""
        response = client.get("/assignments")
        assert response.status_code == 200
        
        data = response.json()
        assert "assignments" in data
        assert len(data["assignments"]) == 2
    
    def test_create_assignment(self, setup_test_data):
        """Test creating a new assignment"""
        new_assignment = {
            "employee_id": 3,
            "shift_id": 3,
            "date": "2024-01-16",
            "status": "assigned"
        }
        response = client.post("/assignments", json=new_assignment)
        assert response.status_code == 200
        
        data = response.json()
        assert "assignment" in data
        assert data["assignment"]["employee_id"] == 3
        assert data["assignment"]["shift_id"] == 3
        assert data["assignment"]["date"] == "2024-01-16"
    
    def test_update_assignment(self, setup_test_data):
        """Test updating an assignment"""
        update_data = {
            "status": "completed"
        }
        response = client.put("/assignments/1", json=update_data)
        assert response.status_code == 200
        
        data = response.json()
        assert "assignment" in data
        assert data["assignment"]["status"] == "completed"
    
    def test_delete_assignment(self, setup_test_data):
        """Test deleting an assignment"""
        response = client.delete("/assignments/2")
        assert response.status_code == 200
        
        # Verify assignment was deleted
        response = client.get("/assignments")
        assignments = response.json()["assignments"]
        assert len(assignments) == 1
        assert assignments[0]["id"] == 1

class TestFlexRequests:
    def test_get_flex_requests(self, setup_test_data):
        """Test getting all flex requests"""
        response = client.get("/flex-requests")
        assert response.status_code == 200
        
        data = response.json()
        assert "flex_requests" in data
        assert len(data["flex_requests"]) == 0
    
    def test_create_flex_request(self, setup_test_data):
        """Test creating a new flex request"""
        response = client.post("/flex-requests", params={
            "employee_id": 1,
            "shift_id": 2,
            "date": "2024-01-17",
            "request_type": "swap",
            "reason": "Personal emergency"
        })
        assert response.status_code == 200
        
        data = response.json()
        assert "flex_request" in data
        assert data["flex_request"]["employee_id"] == 1
        assert data["flex_request"]["request_type"] == "swap"
        assert data["flex_request"]["status"] == "pending"

class TestErrorHandling:
    def test_invalid_employee_id(self, setup_test_data):
        """Test creating assignment with invalid employee ID"""
        new_assignment = {
            "employee_id": 999,  # Non-existent employee
            "shift_id": 1,
            "date": "2024-01-15",
            "status": "assigned"
        }
        response = client.post("/assignments", json=new_assignment)
        assert response.status_code == 400
        assert "Employee not found" in response.json()["detail"]
    
    def test_invalid_shift_id(self, setup_test_data):
        """Test creating assignment with invalid shift ID"""
        new_assignment = {
            "employee_id": 1,
            "shift_id": 999,  # Non-existent shift
            "date": "2024-01-15",
            "status": "assigned"
        }
        response = client.post("/assignments", json=new_assignment)
        assert response.status_code == 400
        assert "Shift not found" in response.json()["detail"]
    
    def test_duplicate_assignment(self, setup_test_data):
        """Test creating duplicate assignment"""
        new_assignment = {
            "employee_id": 1,
            "shift_id": 1,
            "date": "2024-01-15",  # Same as existing assignment
            "status": "assigned"
        }
        response = client.post("/assignments", json=new_assignment)
        assert response.status_code == 400
        assert "Assignment already exists" in response.json()["detail"]

if __name__ == "__main__":
    pytest.main([__file__]) 