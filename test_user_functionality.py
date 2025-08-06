#!/usr/bin/env python3
"""
Comprehensive Test Script for Rosterboard User Functionality
Tests all features described in the USER_GUIDE.md
"""

import requests
import json
import time
from typing import Dict, List, Any

class RosterboardTester:
    def __init__(self, base_url: str = "http://localhost:8000"):
        self.base_url = base_url
        self.session = requests.Session()
        
    def test_api_health(self) -> bool:
        """Test 1: API Health Check"""
        print("🔍 Testing API Health...")
        try:
            response = self.session.get(f"{self.base_url}/")
            if response.status_code == 200:
                data = response.json()
                if data.get("message") == "Rosterboard API is running":
                    print("✅ API is running correctly")
                    return True
            print(f"❌ API health check failed: {response.status_code}")
            return False
        except Exception as e:
            print(f"❌ API health check error: {e}")
            return False
    
    def test_get_employees(self) -> bool:
        """Test 2: Get Employees (Step 1 from User Guide)"""
        print("\n👥 Testing Employee Management...")
        try:
            response = self.session.get(f"{self.base_url}/employees")
            if response.status_code == 200:
                data = response.json()
                employees = data.get("employees", [])
                print(f"✅ Found {len(employees)} employees")
                for emp in employees[:3]:  # Show first 3
                    print(f"   - {emp['name']} ({emp['code']})")
                return True
            print(f"❌ Failed to get employees: {response.status_code}")
            return False
        except Exception as e:
            print(f"❌ Employee test error: {e}")
            return False
    
    def test_get_shifts(self) -> bool:
        """Test 3: Get Shifts/Services"""
        print("\n🕐 Testing Services/Shifts...")
        try:
            response = self.session.get(f"{self.base_url}/shifts")
            if response.status_code == 200:
                data = response.json()
                shifts = data.get("shifts", [])
                print(f"✅ Found {len(shifts)} shifts")
                for shift in shifts[:3]:  # Show first 3
                    print(f"   - {shift['name']} ({shift['start_time']}-{shift['end_time']})")
                return True
            print(f"❌ Failed to get shifts: {response.status_code}")
            return False
        except Exception as e:
            print(f"❌ Shifts test error: {e}")
            return False
    
    def test_get_assignments(self) -> bool:
        """Test 4: Get Assignments (Roster functionality)"""
        print("\n📅 Testing Roster/Assignments...")
        try:
            response = self.session.get(f"{self.base_url}/assignments")
            if response.status_code == 200:
                data = response.json()
                assignments = data.get("assignments", [])
                print(f"✅ Found {len(assignments)} assignments")
                for assignment in assignments[:3]:  # Show first 3
                    print(f"   - Employee {assignment['employee_id']} on {assignment['date']}")
                return True
            print(f"❌ Failed to get assignments: {response.status_code}")
            return False
        except Exception as e:
            print(f"❌ Assignments test error: {e}")
            return False
    
    def test_get_flex_requests(self) -> bool:
        """Test 5: Get Flex Requests"""
        print("\n🔄 Testing Flex Requests...")
        try:
            response = self.session.get(f"{self.base_url}/flex-requests")
            if response.status_code == 200:
                data = response.json()
                requests = data.get("flex_requests", [])
                print(f"✅ Found {len(requests)} flex requests")
                return True
            print(f"❌ Failed to get flex requests: {response.status_code}")
            return False
        except Exception as e:
            print(f"❌ Flex requests test error: {e}")
            return False
    
    def test_create_employee(self) -> bool:
        """Test 6: Create Employee (User Guide Step 2)"""
        print("\n➕ Testing Create Employee...")
        try:
            # Use a unique code to avoid conflicts
            import random
            unique_code = f"TEST{random.randint(1000, 9999)}"
            
            response = self.session.post(
                f"{self.base_url}/employees",
                params={
                    "name": "Test Employee",
                    "code": unique_code,
                    "unit_id": 1
                }
            )
            
            if response.status_code == 200:
                data = response.json()
                print(f"✅ Created employee: {data['employee']['name']}")
                return True
            else:
                print(f"❌ Failed to create employee: {response.status_code}")
                print(f"   Response: {response.text}")
                return False
        except Exception as e:
            print(f"❌ Create employee error: {e}")
            return False
    
    def test_create_shift(self) -> bool:
        """Test 7: Create Shift"""
        print("\n➕ Testing Create Shift...")
        try:
            import random
            unique_name = f"Test Shift {random.randint(100, 999)}"
            
            response = self.session.post(
                f"{self.base_url}/shifts",
                params={
                    "name": unique_name,
                    "start_time": "09:00",
                    "end_time": "17:00",
                    "color": "#FF0000",
                    "unit_id": 1
                }
            )
            
            if response.status_code == 200:
                data = response.json()
                print(f"✅ Created shift: {data['shift']['name']}")
                return True
            else:
                print(f"❌ Failed to create shift: {response.status_code}")
                print(f"   Response: {response.text}")
                return False
        except Exception as e:
            print(f"❌ Create shift error: {e}")
            return False
    
    def test_create_assignment(self) -> bool:
        """Test 8: Create Assignment (User Guide Step 3)"""
        print("\n➕ Testing Create Assignment...")
        try:
            # First get existing employees and shifts
            emp_response = self.session.get(f"{self.base_url}/employees")
            shift_response = self.session.get(f"{self.base_url}/shifts")
            
            if emp_response.status_code != 200 or shift_response.status_code != 200:
                print("❌ Could not get employees or shifts for assignment test")
                return False
            
            employees = emp_response.json()["employees"]
            shifts = shift_response.json()["shifts"]
            
            if not employees or not shifts:
                print("❌ No employees or shifts available for assignment test")
                return False
            
            # Create assignment with first employee and first shift
            assignment_data = {
                "employee_id": employees[0]["id"],
                "shift_id": shifts[0]["id"],
                "date": "2024-12-25",  # Use a future date
                "status": "assigned",
                "unit_id": employees[0]["unit_id"],
                "period_id": 1  # Default period
            }
            
            response = self.session.post(
                f"{self.base_url}/assignments",
                json=assignment_data
            )
            
            if response.status_code == 200:
                data = response.json()
                print(f"✅ Created assignment for employee {assignment_data['employee_id']}")
                return True
            else:
                print(f"❌ Failed to create assignment: {response.status_code}")
                print(f"   Response: {response.text}")
                return False
        except Exception as e:
            print(f"❌ Create assignment error: {e}")
            return False
    
    def test_update_assignment(self) -> bool:
        """Test 9: Update Assignment"""
        print("\n✏️ Testing Update Assignment...")
        try:
            # Get existing assignments
            response = self.session.get(f"{self.base_url}/assignments")
            if response.status_code != 200:
                print("❌ Could not get assignments for update test")
                return False
            
            assignments = response.json()["assignments"]
            if not assignments:
                print("❌ No assignments available for update test")
                return False
            
            # Update the first assignment
            assignment_id = assignments[0]["id"]
            update_data = {
                "status": "completed"
            }
            
            response = self.session.put(
                f"{self.base_url}/assignments/{assignment_id}",
                json=update_data
            )
            
            if response.status_code == 200:
                data = response.json()
                print(f"✅ Updated assignment {assignment_id}")
                return True
            else:
                print(f"❌ Failed to update assignment: {response.status_code}")
                print(f"   Response: {response.text}")
                return False
        except Exception as e:
            print(f"❌ Update assignment error: {e}")
            return False
    
    def test_delete_assignment(self) -> bool:
        """Test 10: Delete Assignment"""
        print("\n🗑️ Testing Delete Assignment...")
        try:
            # Get existing assignments
            response = self.session.get(f"{self.base_url}/assignments")
            if response.status_code != 200:
                print("❌ Could not get assignments for delete test")
                return False
            
            assignments = response.json()["assignments"]
            if not assignments:
                print("❌ No assignments available for delete test")
                return False
            
            # Delete the last assignment
            assignment_id = assignments[-1]["id"]
            
            response = self.session.delete(f"{self.base_url}/assignments/{assignment_id}")
            
            if response.status_code == 200:
                print(f"✅ Deleted assignment {assignment_id}")
                return True
            else:
                print(f"❌ Failed to delete assignment: {response.status_code}")
                print(f"   Response: {response.text}")
                return False
        except Exception as e:
            print(f"❌ Delete assignment error: {e}")
            return False
    
    def test_new_api_endpoints(self) -> bool:
        """Test 11: New API Endpoints (from README2.md)"""
        print("\n🆕 Testing New API Endpoints...")
        try:
            # Test units endpoint
            response = self.session.get(f"{self.base_url}/api/units")
            if response.status_code == 200:
                data = response.json()
                units = data.get("units", [])
                print(f"✅ Found {len(units)} units")
                
                if units:
                    # Test periods for first unit
                    unit_id = units[0]["id"]
                    response = self.session.get(f"{self.base_url}/api/units/{unit_id}/periods")
                    if response.status_code == 200:
                        data = response.json()
                        periods = data.get("periods", [])
                        print(f"✅ Found {len(periods)} periods for unit {unit_id}")
                        
                        if periods:
                            # Test rosterboard data
                            period_id = periods[0]["id"]
                            response = self.session.get(f"{self.base_url}/api/units/{unit_id}/period/{period_id}/data")
                            if response.status_code == 200:
                                print("✅ Successfully retrieved rosterboard data")
                                return True
                            else:
                                print(f"❌ Failed to get rosterboard data: {response.status_code}")
                                return False
                        else:
                            print("⚠️ No periods found for testing rosterboard data")
                            return True
                    else:
                        print(f"❌ Failed to get periods: {response.status_code}")
                        return False
                else:
                    print("⚠️ No units found for testing periods")
                    return True
            else:
                print(f"❌ Failed to get units: {response.status_code}")
                return False
        except Exception as e:
            print(f"❌ New API endpoints test error: {e}")
            return False
    
    def test_frontend_accessibility(self) -> bool:
        """Test 12: Frontend Accessibility"""
        print("\n🌐 Testing Frontend Accessibility...")
        try:
            response = self.session.get("http://localhost:3000")
            if response.status_code == 200:
                print("✅ Frontend is accessible")
                return True
            else:
                print(f"❌ Frontend not accessible: {response.status_code}")
                return False
        except Exception as e:
            print(f"❌ Frontend accessibility error: {e}")
            return False
    
    def run_all_tests(self) -> Dict[str, bool]:
        """Run all tests and return results"""
        print("🧪 Starting Comprehensive Rosterboard Functionality Test")
        print("=" * 60)
        
        tests = [
            ("API Health", self.test_api_health),
            ("Get Employees", self.test_get_employees),
            ("Get Shifts", self.test_get_shifts),
            ("Get Assignments", self.test_get_assignments),
            ("Get Flex Requests", self.test_get_flex_requests),
            ("Create Employee", self.test_create_employee),
            ("Create Shift", self.test_create_shift),
            ("Create Assignment", self.test_create_assignment),
            ("Update Assignment", self.test_update_assignment),
            ("Delete Assignment", self.test_delete_assignment),
            ("New API Endpoints", self.test_new_api_endpoints),
            ("Frontend Accessibility", self.test_frontend_accessibility),
        ]
        
        results = {}
        passed = 0
        total = len(tests)
        
        for test_name, test_func in tests:
            try:
                result = test_func()
                results[test_name] = result
                if result:
                    passed += 1
            except Exception as e:
                print(f"❌ {test_name} test crashed: {e}")
                results[test_name] = False
        
        print("\n" + "=" * 60)
        print("📊 TEST RESULTS SUMMARY")
        print("=" * 60)
        
        for test_name, result in results.items():
            status = "✅ PASS" if result else "❌ FAIL"
            print(f"{status} {test_name}")
        
        print(f"\n🎯 Overall: {passed}/{total} tests passed ({passed/total*100:.1f}%)")
        
        if passed == total:
            print("🎉 ALL TESTS PASSED! The application is working as expected.")
        else:
            print("⚠️ Some tests failed. Please check the issues above.")
        
        return results

def main():
    """Main test runner"""
    tester = RosterboardTester()
    results = tester.run_all_tests()
    
    # Return exit code based on results
    if all(results.values()):
        return 0
    else:
        return 1

if __name__ == "__main__":
    exit(main()) 