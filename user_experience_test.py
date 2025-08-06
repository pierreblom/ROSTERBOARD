#!/usr/bin/env python3
"""
User Experience Test for Rosterboard
Simulates all user workflows described in USER_GUIDE.md
"""

import requests
import json
import time
from typing import Dict, List, Any

class RosterboardUserExperienceTest:
    def __init__(self, base_url: str = "http://localhost:8000"):
        self.base_url = base_url
        self.session = requests.Session()
        
    def test_user_workflow_1_employee_management(self) -> bool:
        """Test User Guide Step 1: Managing Employees"""
        print("👥 Testing Employee Management Workflow...")
        print("   (User Guide: Click 'Employees' → Add Employee → Fill Form → Save)")
        
        try:
            # Step 1: View employees (Dashboard shows employee list)
            response = self.session.get(f"{self.base_url}/employees")
            if response.status_code != 200:
                print("   ❌ Cannot view employees")
                return False
            
            data = response.json()
            employees = data.get("employees", [])
            print(f"   ✅ Can view {len(employees)} employees")
            
            # Step 2: Create new employee (simulate form submission)
            import random
            unique_code = f"USER{random.randint(1000, 9999)}"
            
            response = self.session.post(
                f"{self.base_url}/employees",
                params={
                    "name": "Alice Johnson",
                    "code": unique_code,
                    "unit_id": 1
                }
            )
            
            if response.status_code == 200:
                data = response.json()
                print(f"   ✅ Successfully created employee: {data['employee']['name']}")
                
                # Step 3: Verify employee appears in list
                response = self.session.get(f"{self.base_url}/employees")
                if response.status_code == 200:
                    data = response.json()
                    new_employees = data.get("employees", [])
                    if len(new_employees) > len(employees):
                        print(f"   ✅ Employee list updated: {len(new_employees)} employees")
                        return True
                    else:
                        print("   ❌ Employee not added to list")
                        return False
                else:
                    print("   ❌ Cannot verify employee creation")
                    return False
            else:
                print(f"   ❌ Failed to create employee: {response.status_code}")
                return False
                
        except Exception as e:
            print(f"   ❌ Employee management workflow error: {e}")
            return False
    
    def test_user_workflow_2_schedule_management(self) -> bool:
        """Test User Guide Step 2: Viewing and Managing Schedules"""
        print("\n📅 Testing Schedule Management Workflow...")
        print("   (User Guide: Go to Roster → Week View → See assignments)")
        
        try:
            # Step 1: Get assignments (Roster page shows assignments)
            response = self.session.get(f"{self.base_url}/assignments")
            if response.status_code != 200:
                print("   ❌ Cannot view assignments")
                return False
            
            data = response.json()
            assignments = data.get("assignments", [])
            print(f"   ✅ Can view {len(assignments)} assignments")
            
            # Step 2: Get employees and shifts for context
            emp_response = self.session.get(f"{self.base_url}/employees")
            shift_response = self.session.get(f"{self.base_url}/shifts")
            
            if emp_response.status_code == 200 and shift_response.status_code == 200:
                employees = emp_response.json()["employees"]
                shifts = shift_response.json()["shifts"]
                print(f"   ✅ Can view {len(employees)} employees and {len(shifts)} shifts")
                
                # Step 3: Show sample assignment details (like clicking on assignment cell)
                if assignments:
                    assignment = assignments[0]
                    employee = next((e for e in employees if e["id"] == assignment["employee_id"]), None)
                    shift = next((s for s in shifts if s["id"] == assignment["shift_id"]), None)
                    
                    if employee and shift:
                        print(f"   ✅ Sample assignment: {employee['name']} on {shift['name']} ({assignment['date']})")
                        return True
                    else:
                        print("   ⚠️ Cannot show assignment details (missing employee/shift data)")
                        return True
                else:
                    print("   ⚠️ No assignments to display")
                    return True
            else:
                print("   ❌ Cannot get employee/shift data for context")
                return False
                
        except Exception as e:
            print(f"   ❌ Schedule management workflow error: {e}")
            return False
    
    def test_user_workflow_3_services_management(self) -> bool:
        """Test User Guide Step 3: Managing Services/Shifts"""
        print("\n🕐 Testing Services/Shifts Management Workflow...")
        print("   (User Guide: Click 'Services' → View shifts → Add Service)")
        
        try:
            # Step 1: View existing services (shifts)
            response = self.session.get(f"{self.base_url}/shifts")
            if response.status_code != 200:
                print("   ❌ Cannot view services")
                return False
            
            data = response.json()
            shifts = data.get("shifts", [])
            print(f"   ✅ Can view {len(shifts)} services")
            
            # Show sample services
            for shift in shifts[:3]:
                print(f"   - {shift['name']} ({shift['start_time']}-{shift['end_time']})")
            
            # Step 2: Create new service (simulate Add Service form)
            import random
            unique_name = f"Test Service {random.randint(100, 999)}"
            
            response = self.session.post(
                f"{self.base_url}/shifts",
                params={
                    "name": unique_name,
                    "start_time": "10:00",
                    "end_time": "18:00",
                    "color": "#FF5722",
                    "unit_id": 1
                }
            )
            
            if response.status_code == 200:
                data = response.json()
                print(f"   ✅ Successfully created service: {data['shift']['name']}")
                return True
            else:
                print(f"   ❌ Failed to create service: {response.status_code}")
                return False
                
        except Exception as e:
            print(f"   ❌ Services management workflow error: {e}")
            return False
    
    def test_user_workflow_4_creating_assignments(self) -> bool:
        """Test User Guide Step 4: Creating Assignments"""
        print("\n➕ Testing Assignment Creation Workflow...")
        print("   (User Guide: Go to Roster → Click employee cell → Select shift → Save)")
        
        try:
            # Step 1: Get available employees and shifts
            emp_response = self.session.get(f"{self.base_url}/employees")
            shift_response = self.session.get(f"{self.base_url}/shifts")
            
            if emp_response.status_code != 200 or shift_response.status_code != 200:
                print("   ❌ Cannot get employees or shifts")
                return False
            
            employees = emp_response.json()["employees"]
            shifts = shift_response.json()["shifts"]
            
            if not employees or not shifts:
                print("   ❌ No employees or shifts available")
                return False
            
            # Step 2: Create assignment (simulate clicking cell and selecting shift)
            assignment_data = {
                "employee_id": employees[0]["id"],
                "shift_id": shifts[0]["id"],
                "date": "2024-12-26",  # Future date
                "status": "assigned",
                "unit_id": employees[0]["unit_id"],
                "period_id": 1
            }
            
            response = self.session.post(
                f"{self.base_url}/assignments",
                json=assignment_data
            )
            
            if response.status_code == 200:
                data = response.json()
                print(f"   ✅ Successfully created assignment for employee {assignment_data['employee_id']}")
                return True
            else:
                print(f"   ❌ Failed to create assignment: {response.status_code}")
                print(f"      Response: {response.text}")
                return False
                
        except Exception as e:
            print(f"   ❌ Assignment creation workflow error: {e}")
            return False
    
    def test_user_workflow_5_team_selection(self) -> bool:
        """Test User Guide: Team Selection Feature"""
        print("\n🏢 Testing Team Selection Workflow...")
        print("   (User Guide: Select team from 'My Teams' dropdown)")
        
        try:
            # Step 1: Get available units (teams)
            response = self.session.get(f"{self.base_url}/api/units")
            if response.status_code != 200:
                print("   ❌ Cannot get teams")
                return False
            
            data = response.json()
            units = data.get("units", [])
            print(f"   ✅ Found {len(units)} teams available")
            
            # Show available teams
            for unit in units:
                print(f"   - {unit['name']} ({unit['code']})")
            
            # Step 2: Test team-specific data (select a team)
            if units:
                unit_id = units[0]["id"]
                print(f"   ✅ Selected team: {units[0]['name']}")
                
                # Get team-specific periods
                response = self.session.get(f"{self.base_url}/api/units/{unit_id}/periods")
                if response.status_code == 200:
                    data = response.json()
                    periods = data.get("periods", [])
                    print(f"   ✅ Team has {len(periods)} periods")
                    
                    # Get team-specific rosterboard data
                    if periods:
                        period_id = periods[0]["id"]
                        response = self.session.get(f"{self.base_url}/api/units/{unit_id}/period/{period_id}/data")
                        if response.status_code == 200:
                            print("   ✅ Successfully retrieved team-specific data")
                            return True
                        else:
                            print("   ❌ Cannot get team-specific data")
                            return False
                    else:
                        print("   ⚠️ Team has no periods")
                        return True
                else:
                    print("   ❌ Cannot get team periods")
                    return False
            else:
                print("   ⚠️ No teams available")
                return True
                
        except Exception as e:
            print(f"   ❌ Team selection workflow error: {e}")
            return False
    
    def test_user_workflow_6_dashboard_overview(self) -> bool:
        """Test User Guide: Dashboard Overview"""
        print("\n📊 Testing Dashboard Overview...")
        print("   (User Guide: Main dashboard shows team information and statistics)")
        
        try:
            # Step 1: Get team information (Dashboard shows team stats)
            response = self.session.get(f"{self.base_url}/api/units")
            if response.status_code != 200:
                print("   ❌ Cannot get team information")
                return False
            
            data = response.json()
            units = data.get("units", [])
            
            if units:
                unit_id = units[0]["id"]
                print(f"   ✅ Dashboard shows team: {units[0]['name']}")
                
                # Step 2: Get team statistics
                emp_response = self.session.get(f"{self.base_url}/employees")
                shift_response = self.session.get(f"{self.base_url}/shifts")
                assignment_response = self.session.get(f"{self.base_url}/assignments")
                
                if all(r.status_code == 200 for r in [emp_response, shift_response, assignment_response]):
                    employees = emp_response.json()["employees"]
                    shifts = shift_response.json()["shifts"]
                    assignments = assignment_response.json()["assignments"]
                    
                    # Filter by team
                    team_employees = [e for e in employees if e["unit_id"] == unit_id]
                    team_shifts = [s for s in shifts if s["unit_id"] == unit_id]
                    team_assignments = [a for a in assignments if a["unit_id"] == unit_id]
                    
                    print(f"   ✅ Team statistics:")
                    print(f"      - {len(team_employees)} employees")
                    print(f"      - {len(team_shifts)} services")
                    print(f"      - {len(team_assignments)} assignments")
                    
                    return True
                else:
                    print("   ❌ Cannot get team statistics")
                    return False
            else:
                print("   ⚠️ No teams available for dashboard")
                return True
                
        except Exception as e:
            print(f"   ❌ Dashboard overview error: {e}")
            return False
    
    def test_user_workflow_7_flex_requests(self) -> bool:
        """Test User Guide: Flexible Work Requests"""
        print("\n🔄 Testing Flexible Work Requests...")
        print("   (User Guide: Handle flexible work requests)")
        
        try:
            # Step 1: View existing flex requests
            response = self.session.get(f"{self.base_url}/flex-requests")
            if response.status_code != 200:
                print("   ❌ Cannot view flex requests")
                return False
            
            data = response.json()
            requests_list = data.get("flex_requests", [])
            print(f"   ✅ Can view {len(requests_list)} flex requests")
            
            # Show sample requests
            for req in requests_list[:2]:
                print(f"   - Employee {req['employee_id']} on {req['date']} ({req['request_type']})")
            
            # Step 2: Create new flex request (simulate employee request)
            if requests_list:
                # Update status of existing request (simulate approval/rejection)
                request_id = requests_list[0]["id"]
                response = self.session.put(
                    f"{self.base_url}/flex-requests/{request_id}/status",
                    params={"status": "approved"}
                )
                
                if response.status_code == 200:
                    print(f"   ✅ Successfully updated flex request {request_id} status")
                    return True
                else:
                    print(f"   ❌ Failed to update flex request: {response.status_code}")
                    return False
            else:
                print("   ⚠️ No flex requests to manage")
                return True
                
        except Exception as e:
            print(f"   ❌ Flex requests workflow error: {e}")
            return False
    
    def test_user_workflow_8_navigation_and_ui(self) -> bool:
        """Test User Guide: Navigation and UI Elements"""
        print("\n🧭 Testing Navigation and UI...")
        print("   (User Guide: Navigation sidebar with all sections)")
        
        try:
            # Test all main navigation endpoints exist
            endpoints = [
                ("Dashboard", "/"),
                ("Employees", "/employees"),
                ("Services", "/shifts"),
                ("Assignments", "/assignments"),
                ("Flex Requests", "/flex-requests"),
                ("Units", "/api/units")
            ]
            
            working_endpoints = 0
            for name, endpoint in endpoints:
                response = self.session.get(f"{self.base_url}{endpoint}")
                if response.status_code == 200:
                    print(f"   ✅ {name} page accessible")
                    working_endpoints += 1
                else:
                    print(f"   ❌ {name} page not accessible: {response.status_code}")
            
            print(f"   📊 {working_endpoints}/{len(endpoints)} navigation endpoints working")
            
            # Test frontend accessibility
            response = self.session.get("http://localhost:3000")
            if response.status_code == 200:
                print("   ✅ Frontend UI accessible")
                return True
            else:
                print("   ❌ Frontend UI not accessible")
                return False
                
        except Exception as e:
            print(f"   ❌ Navigation and UI test error: {e}")
            return False
    
    def run_user_experience_tests(self) -> Dict[str, bool]:
        """Run all user experience tests"""
        print("🎯 Starting Rosterboard User Experience Tests")
        print("=" * 60)
        print("Testing all workflows described in USER_GUIDE.md")
        print("=" * 60)
        
        workflows = [
            ("Employee Management", self.test_user_workflow_1_employee_management),
            ("Schedule Management", self.test_user_workflow_2_schedule_management),
            ("Services Management", self.test_user_workflow_3_services_management),
            ("Assignment Creation", self.test_user_workflow_4_creating_assignments),
            ("Team Selection", self.test_user_workflow_5_team_selection),
            ("Dashboard Overview", self.test_user_workflow_6_dashboard_overview),
            ("Flex Requests", self.test_user_workflow_7_flex_requests),
            ("Navigation & UI", self.test_user_workflow_8_navigation_and_ui),
        ]
        
        results = {}
        passed = 0
        total = len(workflows)
        
        for workflow_name, workflow_func in workflows:
            try:
                result = workflow_func()
                results[workflow_name] = result
                if result:
                    passed += 1
            except Exception as e:
                print(f"   ❌ {workflow_name} workflow crashed: {e}")
                results[workflow_name] = False
        
        print("\n" + "=" * 60)
        print("📊 USER EXPERIENCE TEST RESULTS")
        print("=" * 60)
        
        for workflow_name, result in results.items():
            status = "✅ PASS" if result else "❌ FAIL"
            print(f"{status} {workflow_name}")
        
        print(f"\n🎯 Overall: {passed}/{total} workflows working ({passed/total*100:.1f}%)")
        
        if passed == total:
            print("🎉 ALL USER WORKFLOWS WORKING! The application is fully functional.")
            print("✅ Users can perform all tasks described in the USER_GUIDE.md")
        elif passed >= total * 0.8:
            print("✅ MOST USER WORKFLOWS WORKING! The application is mostly functional.")
            print("⚠️ Some features may need minor fixes.")
        else:
            print("⚠️ MANY USER WORKFLOWS FAILING! The application needs significant work.")
            print("❌ Users cannot perform many tasks described in the USER_GUIDE.md")
        
        return results

def main():
    """Main test runner"""
    tester = RosterboardUserExperienceTest()
    results = tester.run_user_experience_tests()
    
    # Return exit code based on results
    if all(results.values()):
        return 0
    else:
        return 1

if __name__ == "__main__":
    exit(main()) 