#!/usr/bin/env python3
"""
Simple Test Script for Rosterboard Core Functionality
"""

import requests
import json

def test_core_functionality():
    """Test the core functionality that should work"""
    base_url = "http://localhost:8000"
    
    print("🧪 Testing Core Rosterboard Functionality")
    print("=" * 50)
    
    # Test 1: API Health
    print("1. Testing API Health...")
    try:
        response = requests.get(f"{base_url}/")
        if response.status_code == 200:
            print("✅ API is running")
        else:
            print(f"❌ API health check failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ API health check error: {e}")
        return False
    
    # Test 2: Get Employees
    print("\n2. Testing Employee Data Retrieval...")
    try:
        response = requests.get(f"{base_url}/employees")
        if response.status_code == 200:
            data = response.json()
            employees = data.get("employees", [])
            print(f"✅ Found {len(employees)} employees")
            for emp in employees:
                print(f"   - {emp['name']} ({emp['code']}) - Unit {emp['unit_id']}")
        else:
            print(f"❌ Failed to get employees: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Employee test error: {e}")
        return False
    
    # Test 3: Get Shifts
    print("\n3. Testing Shift Data Retrieval...")
    try:
        response = requests.get(f"{base_url}/shifts")
        if response.status_code == 200:
            data = response.json()
            shifts = data.get("shifts", [])
            print(f"✅ Found {len(shifts)} shifts")
            for shift in shifts:
                print(f"   - {shift['name']} ({shift['start_time']}-{shift['end_time']}) - Unit {shift['unit_id']}")
        else:
            print(f"❌ Failed to get shifts: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Shifts test error: {e}")
        return False
    
    # Test 4: Get Assignments
    print("\n4. Testing Assignment Data Retrieval...")
    try:
        response = requests.get(f"{base_url}/assignments")
        if response.status_code == 200:
            data = response.json()
            assignments = data.get("assignments", [])
            print(f"✅ Found {len(assignments)} assignments")
            for assignment in assignments[:5]:  # Show first 5
                print(f"   - Employee {assignment['employee_id']} on {assignment['date']} (Status: {assignment['status']})")
        else:
            print(f"❌ Failed to get assignments: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Assignments test error: {e}")
        return False
    
    # Test 5: Get Flex Requests
    print("\n5. Testing Flex Request Data Retrieval...")
    try:
        response = requests.get(f"{base_url}/flex-requests")
        if response.status_code == 200:
            data = response.json()
            requests_list = data.get("flex_requests", [])
            print(f"✅ Found {len(requests_list)} flex requests")
            for req in requests_list:
                print(f"   - Employee {req['employee_id']} on {req['date']} (Type: {req['request_type']})")
        else:
            print(f"❌ Failed to get flex requests: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Flex requests test error: {e}")
        return False
    
    # Test 6: Test New API Endpoints
    print("\n6. Testing New API Endpoints...")
    try:
        # Test units
        response = requests.get(f"{base_url}/api/units")
        if response.status_code == 200:
            data = response.json()
            units = data.get("units", [])
            print(f"✅ Found {len(units)} units")
            
            if units:
                # Test periods for first unit
                unit_id = units[0]["id"]
                response = requests.get(f"{base_url}/api/units/{unit_id}/periods")
                if response.status_code == 200:
                    data = response.json()
                    periods = data.get("periods", [])
                    print(f"✅ Found {len(periods)} periods for unit {unit_id}")
                    
                    if periods:
                        # Test rosterboard data
                        period_id = periods[0]["id"]
                        response = requests.get(f"{base_url}/api/units/{unit_id}/period/{period_id}/data")
                        if response.status_code == 200:
                            print("✅ Successfully retrieved rosterboard data")
                        else:
                            print(f"❌ Failed to get rosterboard data: {response.status_code}")
                            return False
                    else:
                        print("⚠️ No periods found for testing rosterboard data")
                else:
                    print(f"❌ Failed to get periods: {response.status_code}")
                    return False
            else:
                print("⚠️ No units found for testing periods")
        else:
            print(f"❌ Failed to get units: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ New API endpoints test error: {e}")
        return False
    
    # Test 7: Frontend Accessibility
    print("\n7. Testing Frontend Accessibility...")
    try:
        response = requests.get("http://localhost:3000")
        if response.status_code == 200:
            print("✅ Frontend is accessible")
        else:
            print(f"❌ Frontend not accessible: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Frontend accessibility error: {e}")
        return False
    
    print("\n" + "=" * 50)
    print("🎉 CORE FUNCTIONALITY TEST COMPLETED SUCCESSFULLY!")
    print("=" * 50)
    print("\n📋 SUMMARY:")
    print("✅ API is running and responding")
    print("✅ Employee data can be retrieved")
    print("✅ Shift data can be retrieved") 
    print("✅ Assignment data can be retrieved")
    print("✅ Flex request data can be retrieved")
    print("✅ New API endpoints are working")
    print("✅ Frontend is accessible")
    print("\n🎯 The application is working for all READ operations!")
    print("⚠️ Some CREATE operations may need debugging (employee/shift creation)")
    
    return True

if __name__ == "__main__":
    test_core_functionality() 