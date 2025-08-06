# Rosterboard Program Overview

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              ROSTERBOARD SYSTEM                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────┐    HTTP API    ┌─────────────────┐                    │
│  │   FRONTEND      │ ◄────────────► │    BACKEND      │                    │
│  │   (Next.js)     │                │   (FastAPI)     │                    │
│  └─────────────────┘                └─────────────────┘                    │
│           │                                    │                           │
│           │                                    │                           │
│  ┌─────────────────┐                ┌─────────────────┐                    │
│  │   State Mgmt    │                │   Data Layer    │                    │
│  │ (Redux + RTK)   │                │   (CSV Files)   │                    │
│  └─────────────────┘                └─────────────────┘                    │
│           │                                    │                           │
│  ┌─────────────────┐                ┌─────────────────┐                    │
│  │   Data Fetch    │                │   Services      │                    │
│  │ (React Query)   │                │ (Builder/Cmds)  │                    │
│  └─────────────────┘                └─────────────────┘                    │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 📊 Data Flow Diagram

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   CSV Data  │───►│  Builder    │───►│  FastAPI    │───►│  Frontend   │
│   Files     │    │  Service    │    │  Endpoints  │    │  Components │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │                   │
       │                   │                   │                   │
       ▼                   ▼                   ▼                   ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│ employees   │    │ Normalize   │    │ GET /api/   │    │ React Query │
│ shifts      │    │ Data        │    │ units/{id}/ │    │ Hooks       │
│ assignments │    │ Structure   │    │ period/{id}/│    │             │
│ flex_requests│   │             │    │ data        │    │             │
│ units       │    │             │    │             │    │             │
│ periods     │    │             │    │             │    │             │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
       ▲                   ▲                   ▲                   ▲
       │                   │                   │                   │
       │                   │                   │                   │
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│ Commands    │◄───│  Commands   │◄───│  POST/PUT   │◄───│  User       │
│ Service     │    │  Service    │    │  /commands  │    │  Actions    │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
```

## 🔧 Component Breakdown

### Backend (Python/FastAPI)

#### 1. **Data Storage Layer**
```
data/
├── employees.csv      # Employee records (id, name, code, unit_id)
├── shifts.csv         # Shift definitions (id, name, start_time, end_time, unit_id)
├── assignments.csv    # Employee-shift assignments (employee_id, shift_id, date, status)
├── flex_requests.csv  # Flexible work requests
├── units.csv          # Organizational units
└── periods.csv        # Time periods for scheduling
```

#### 2. **Service Layer**
- **`RosterboardBuilder`**: Loads and normalizes CSV data into structured format
- **`RosterboardCommands`**: Handles CRUD operations (create, update, delete assignments)

#### 3. **API Layer**
- **RESTful endpoints** for data retrieval and manipulation
- **CORS middleware** for frontend communication
- **Error handling** with proper HTTP status codes

### Frontend (Next.js/React)

#### 1. **State Management**
- **Redux Toolkit**: Global state for rosterboard data
- **React Query**: Server state management and caching

#### 2. **Component Hierarchy**
```
App Layout
├── Navigation
└── Page Content
    └── Board Component
        ├── EmployeeLine Components
        │   └── EmployeeCell Components
        └── ShiftLine Components
            └── ShiftCell Components
```

#### 3. **Data Flow**
- **Custom hooks** (`useRosterboardData`) fetch data from API
- **Redux store** holds normalized data (employeeLines, shiftLines)
- **Components** consume data from Redux store

## 🚀 How to Work on This Program

### 1. **Setup Development Environment**

```bash
# Backend Setup
cd BE
pip install -r requirements.txt
python main.py  # Runs on http://localhost:8000

# Frontend Setup  
cd frontend
npm install
npm run dev  # Runs on http://localhost:3000
```

### 2. **Key Development Areas**

#### **Backend Development**
- **Add new endpoints** in `BE/main.py`
- **Extend data models** in `BE/models.py`
- **Modify business logic** in `services/builder.py` or `services/commands.py`
- **Update CSV schemas** in `data/` directory

#### **Frontend Development**
- **Add new components** in `frontend/src/components/`
- **Create new pages** in `frontend/src/app/`
- **Extend Redux store** in `frontend/src/store/`
- **Add API calls** in `frontend/src/services/rosterboardAPI.ts`

### 3. **Data Flow for New Features**

1. **Define data structure** in CSV files
2. **Create Pydantic models** in `BE/models.py`
3. **Add API endpoints** in `BE/main.py`
4. **Update frontend types** in `frontend/src/types/`
5. **Add API service methods** in `frontend/src/services/`
6. **Create React components** to display/manipulate data
7. **Update Redux store** if needed

### 4. **Testing Strategy**

- **Backend tests**: Use pytest for API and service testing
- **Frontend tests**: Jest + React Testing Library for component testing
- **Integration tests**: Test full data flow from CSV to UI

## 📋 Current Features

### ✅ Implemented
- **Multi-unit support** with unit and period filtering
- **Employee and shift management**
- **Assignment creation and updates**
- **Flexible work requests**
- **Real-time data synchronization**
- **Responsive UI with Tailwind CSS**

### 🔄 In Progress
- **Drag-and-drop assignment interface**
- **Advanced filtering and search**
- **Reporting and analytics**
- **User authentication and permissions**

## 🎯 Development Workflow

1. **Start with data**: Define CSV structure for new features
2. **Build backend**: Create models, services, and API endpoints
3. **Test API**: Use tools like Postman or curl to verify endpoints
4. **Frontend integration**: Add types, services, and components
5. **UI/UX refinement**: Polish the user interface
6. **Testing**: Write comprehensive tests
7. **Documentation**: Update README and code comments

This architecture provides a solid foundation for building a scalable employee scheduling system with clear separation of concerns and modern development practices. 