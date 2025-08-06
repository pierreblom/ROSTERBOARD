#!/usr/bin/env python3
"""
Test script for the Rosterboard API
"""
import requests
import json

BASE_URL = "http://localhost:8000"

def test_api():
    """Test the API endpoints"""
    print("Testing Rosterboard API...")
    
    # Test root endpoint
    print("\n1. Testing root endpoint...")
    response = requests.get(f"{BASE_URL}/")
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")
    
    # Test getting all data
    print("\n2. Testing rosterboard data endpoint...")
    response = requests.get(f"{BASE_URL}/rosterboard/data")
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Employees: {len(data.get('employees', []))}")
    print(f"Shifts: {len(data.get('shifts', []))}")
    print(f"Assignments: {len(data.get('assignments', []))}")
    
    # Test getting employees
    print("\n3. Testing employees endpoint...")
    response = requests.get(f"{BASE_URL}/employees")
    print(f"Status: {response.status_code}")
    employees = response.json().get('employees', [])
    print(f"Found {len(employees)} employees")
    for emp in employees[:3]:  # Show first 3
        print(f"  - {emp['name']} ({emp['code']})")
    
    # Test getting shifts
    print("\n4. Testing shifts endpoint...")
    response = requests.get(f"{BASE_URL}/shifts")
    print(f"Status: {response.status_code}")
    shifts = response.json().get('shifts', [])
    print(f"Found {len(shifts)} shifts")
    for shift in shifts[:3]:  # Show first 3
        print(f"  - {shift['name']} ({shift['start_time']}-{shift['end_time']})")
    
    # Test getting assignments
    print("\n5. Testing assignments endpoint...")
    response = requests.get(f"{BASE_URL}/assignments")
    print(f"Status: {response.status_code}")
    assignments = response.json().get('assignments', [])
    print(f"Found {len(assignments)} assignments")
    
    # Test creating a new assignment
    print("\n6. Testing assignment creation...")
    new_assignment = {
        "employee_id": 1,
        "shift_id": 2,
        "date": "2024-01-18",
        "status": "assigned"
    }
    response = requests.post(f"{BASE_URL}/assignments", json=new_assignment)
    print(f"Status: {response.status_code}")
    if response.status_code == 200:
        result = response.json()
        print(f"Created assignment: {result.get('assignment', {}).get('id')}")
    
    print("\nAPI test completed!")

if __name__ == "__main__":
    test_api() 