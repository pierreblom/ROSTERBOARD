# Rosterboard User Guide

## 🎯 What is Rosterboard?

Rosterboard is an employee shift management system that helps you:
- **Schedule employees** to different shifts
- **Manage teams** across multiple units
- **Track assignments** and work schedules
- **Handle flexible work requests**
- **Plan and organize** workforce efficiently

## 🚀 Getting Started

### 1. **Access the System**
- Open your web browser
- Navigate to the Rosterboard application
- You'll see the main dashboard with a purple navigation sidebar

### 2. **Select Your Team**
- In the left sidebar, you'll see a "My Teams" dropdown
- Choose your team from the list (e.g., "The Pimpelaer", "Team Alpha", "Team Beta")
- This filters all data to show only your team's information

## 📱 User Interface Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              ROSTERBOARD INTERFACE                          │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────┐                                    ┌─────────────────┐ │
│  │   Navigation    │                                    │   Main Content  │ │
│  │   Sidebar       │                                    │   Area          │ │
│  │                 │                                    │                 │ │
│  │ 📊 Dashboard    │                                    │                 │ │
│  │ 👥 Employees    │                                    │                 │ │
│  │ 🕐 Services     │                                    │                 │ │
│  │ 👤 Clients      │                                    │                 │ │
│  │ 📅 Roster       │                                    │                 │ │
│  │ 📋 Planning     │                                    │                 │ │
│  │ ⚙️ Management   │                                    │                 │ │
│  │                 │                                    │                 │ │
│  └─────────────────┘                                    └─────────────────┘ │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 🔄 User Workflow Diagram

```mermaid
flowchart TD
    A[User Opens Rosterboard] --> B[Select Team from Dropdown]
    B --> C{Choose Action}
    
    C -->|View Schedule| D[Go to Roster Page]
    C -->|Manage Employees| E[Go to Employees Page]
    C -->|Manage Services| F[Go to Services Page]
    C -->|View Dashboard| G[Go to Dashboard]
    C -->|Planning| H[Go to Planning Page]
    C -->|Management| I[Go to Management Page]
    
    D --> J[View Weekly/Daily Schedule]
    J --> K[See Employee Assignments]
    K --> L[See Shift Information]
    
    E --> M[View Employee List]
    M --> N[Add New Employee]
    M --> O[Edit Existing Employee]
    M --> P[View Employee Details]
    
    F --> Q[View Service Types]
    Q --> R[Manage Shift Definitions]
    
    G --> S[View Overview Statistics]
    S --> T[See Team Performance]
    
    H --> U[Plan Future Schedules]
    U --> V[Create Assignments]
    
    I --> W[System Settings]
    W --> X[User Permissions]
    
    L --> Y[Make Changes]
    N --> Y
    O --> Y
    V --> Y
    
    Y --> Z[Save Changes]
    Z --> AA[System Updates CSV Files]
    AA --> BB[Changes Reflected in UI]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#fff3e0
    style Z fill:#e8f5e8
    style AA fill:#e8f5e8
    style BB fill:#e8f5e8
```

## 📋 Step-by-Step Instructions

### **Managing Employees**

```mermaid
sequenceDiagram
    participant U as User
    participant UI as Interface
    participant API as Backend
    participant DB as CSV Files
    
    U->>UI: Click "Employees" in navigation
    UI->>API: GET /employees
    API->>DB: Read employees.csv
    DB-->>API: Employee data
    API-->>UI: Employee list
    UI-->>U: Display employee table
    
    U->>UI: Click "Add Employee" button
    UI-->>U: Show employee form
    
    U->>UI: Fill in employee details
    Note over U: Name, Employee Number, Address, Status
    
    U->>UI: Click "Save"
    UI->>API: POST /employees
    API->>DB: Add to employees.csv
    DB-->>API: Confirmation
    API-->>UI: Success response
    UI-->>U: Show updated employee list
```

**Steps:**
1. Click **"Employees"** in the left navigation
2. Click **"Add Employee"** button
3. Fill in the form:
   - **Name**: Employee's full name
   - **Employee Number**: Unique identifier
   - **Address**: Employee's address (optional)
   - **Status**: Current employment status
4. Click **"Save"** to add the employee

### **Viewing and Managing Schedules**

```mermaid
flowchart LR
    A[Go to Roster Page] --> B[Select View Mode]
    B --> C{Week View or Day View}
    
    C -->|Week View| D[See 7-day schedule]
    C -->|Day View| E[See single day detail]
    
    D --> F[View Employee Lines]
    D --> G[View Shift Lines]
    
    F --> H[See employee assignments]
    G --> I[See shift information]
    
    H --> J[Click on assignment cell]
    I --> J
    
    J --> K{Action Options}
    K -->|Edit| L[Modify assignment]
    K -->|Delete| M[Remove assignment]
    K -->|Add| N[Create new assignment]
    
    L --> O[Save changes]
    M --> O
    N --> O
    
    O --> P[System updates]
    P --> Q[Changes saved to CSV]
    
    style A fill:#e3f2fd
    style B fill:#f3e5f5
    style O fill:#e8f5e8
    style Q fill:#e8f5e8
```

**Steps:**
1. Click **"Roster"** in the navigation
2. Choose **"Week View"** or **"Day View"**
3. **Week View** shows:
   - Employee rows with their assignments
   - Shift rows with shift information
   - Color-coded assignments by shift type
4. **Day View** shows detailed information for a single day
5. Click on any assignment cell to modify it

### **Managing Services/Shifts**

```mermaid
sequenceDiagram
    participant U as User
    participant UI as Interface
    participant API as Backend
    participant DB as CSV Files
    
    U->>UI: Click "Services" in navigation
    UI->>API: GET /shifts
    API->>DB: Read shifts.csv
    DB-->>API: Shift data
    API-->>UI: Service list
    UI-->>U: Display service table
    
    U->>UI: Click "Add Service" button
    UI-->>U: Show service form
    
    U->>UI: Fill in service details
    Note over U: Name, Start Time, End Time, Color, Unit ID
    
    U->>UI: Click "Save"
    UI->>API: POST /shifts
    API->>DB: Add to shifts.csv
    DB-->>API: Confirmation
    API-->>UI: Success response
    UI-->>U: Show updated service list
```

**Steps:**
1. Click **"Services"** in the navigation
2. View existing service types (shifts)
3. Click **"Add Service"** to create new shift types
4. Fill in:
   - **Name**: Shift name (e.g., "Morning Shift")
   - **Start Time**: When shift begins
   - **End Time**: When shift ends
   - **Color**: Visual identifier for the shift
   - **Unit ID**: Which team this shift belongs to

### **Creating Assignments**

```mermaid
flowchart TD
    A[Go to Roster Page] --> B[Select Employee Row]
    B --> C[Click on Date Cell]
    C --> D[Assignment Dialog Opens]
    
    D --> E{Choose Action}
    E -->|Assign Shift| F[Select Shift from Dropdown]
    E -->|Remove Assignment| G[Click Delete]
    E -->|Cancel| H[Close Dialog]
    
    F --> I[Select Date Range]
    I --> J[Set Assignment Status]
    J --> K[Click Save]
    
    G --> L[Confirm Deletion]
    L --> M[Assignment Removed]
    
    K --> N[Assignment Created]
    M --> O[System Updates]
    N --> O
    
    O --> P[CSV File Updated]
    P --> Q[UI Refreshes]
    
    style A fill:#e3f2fd
    style D fill:#fff3e0
    style K fill:#e8f5e8
    style M fill:#e8f5e8
    style Q fill:#e8f5e8
```

**Steps:**
1. Go to the **"Roster"** page
2. Find the employee you want to assign
3. Click on the cell for the desired date
4. In the assignment dialog:
   - Select the **shift type** from dropdown
   - Choose **date range** if needed
   - Set **assignment status** (assigned, pending, etc.)
5. Click **"Save"** to create the assignment

## 🎨 Visual Guide to the Interface

### **Color Coding System**
- **🟢 Green**: Morning shifts
- **🟡 Yellow**: Afternoon shifts  
- **🟠 Orange**: Evening shifts
- **🔵 Blue**: Night shifts
- **⚪ Gray**: Unassigned/empty cells

### **Navigation Icons**
- **📊 Dashboard**: Overview and statistics
- **👥 Employees**: Manage employee information
- **🕐 Services**: Define shift types and schedules
- **👤 Clients**: Manage client information
- **📅 Roster**: View and edit assignments
- **📋 Planning**: Plan future schedules
- **⚙️ Management**: System settings and permissions

## 🔧 Common Tasks

### **Quick Assignment**
1. Go to **Roster** page
2. Click on employee cell for desired date
3. Select shift from dropdown
4. Click **Save**

### **Bulk Operations**
1. Select multiple cells (hold Ctrl/Cmd)
2. Right-click for bulk actions menu
3. Choose action (assign, delete, copy)

### **Filtering and Search**
1. Use the search bar at the top
2. Filter by employee name, shift type, or date
3. Use date picker for specific time periods

## 🚨 Troubleshooting

### **Can't see my team's data?**
- Check that you've selected the correct team from the dropdown
- Ensure you have proper permissions for that team

### **Changes not saving?**
- Check your internet connection
- Try refreshing the page
- Contact your administrator if issues persist

### **Wrong assignment showing?**
- Verify you're looking at the correct date
- Check that you're in the right team view
- Refresh the page to get latest data

## 📞 Support

If you need help:
1. Check this user guide first
2. Contact your system administrator
3. Look for help icons (❓) throughout the interface

---

*This guide covers the basic functionality of Rosterboard. The system is designed to be intuitive and user-friendly while providing powerful scheduling capabilities.* 