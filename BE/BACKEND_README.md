# Rosterboard Backend API

This is the Python/FastAPI backend for the Rosterboard system. It provides a REST API for managing employee schedules, shifts, and assignments using CSV files as the data storage.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Run the API Server

```bash
python main.py
```

Or using uvicorn directly:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

### 3. Test the API

```bash
python test_api.py
```

## 📁 Project Structure

```
├── main.py                 # FastAPI application entry point
├── models.py              # Pydantic data models
├── services/
│   ├── __init__.py
│   ├── builder.py         # Data loading and structuring
│   └── commands.py        # Write operations (CRUD)
├── data/                  # CSV data files
│   ├── employees.csv
│   ├── shifts.csv
│   ├── assignments.csv
│   └── flex_requests.csv
├── requirements.txt       # Python dependencies
└── test_api.py           # API testing script
```

## 🔌 API Endpoints

### GET Endpoints

- `GET /` - API health check
- `GET /rosterboard/data` - Get all rosterboard data
- `GET /employees` - Get all employees
- `GET /shifts` - Get all shifts
- `GET /assignments` - Get all assignments
- `GET /flex-requests` - Get all flex requests

### POST Endpoints

- `POST /employees` - Create a new employee
- `POST /shifts` - Create a new shift
- `POST /assignments` - Create a new assignment
- `POST /flex-requests` - Create a new flex request

### PUT Endpoints

- `PUT /assignments/{id}` - Update an assignment
- `PUT /flex-requests/{id}/status` - Update flex request status

### DELETE Endpoints

- `DELETE /assignments/{id}` - Delete an assignment

## 📊 Data Models

### Employee
```json
{
  "id": 1,
  "name": "John Doe",
  "code": "JD"
}
```

### Shift
```json
{
  "id": 1,
  "name": "Morning Shift",
  "start_time": "06:00",
  "end_time": "14:00",
  "color": "#4CAF50"
}
```

### Assignment
```json
{
  "id": 1,
  "employee_id": 1,
  "shift_id": 1,
  "date": "2024-01-15",
  "status": "assigned"
}
```

## 🔧 Development

### Adding New Endpoints

1. Add the endpoint to `main.py`
2. Add corresponding methods to the services if needed
3. Update the test script to verify functionality

### Data Validation

All data is validated using Pydantic models in `models.py`. The API will automatically return validation errors for invalid data.

### Error Handling

The API includes comprehensive error handling:
- 404 for not found resources
- 500 for server errors
- Validation errors for invalid data

## 🧪 Testing

Run the test script to verify all endpoints:

```bash
python test_api.py
```

This will test:
- API health check
- Data retrieval endpoints
- Data creation endpoints
- Error handling

## 📝 API Documentation

Once the server is running, you can access:
- Interactive API docs: `http://localhost:8000/docs`
- ReDoc documentation: `http://localhost:8000/redoc`

## 🔄 CORS Configuration

The API is configured to allow requests from `http://localhost:3000` (Next.js default port) for frontend integration. 