To implement the **Rosterboard** system using **Python APIs** and **Next.js** with CSV data, you'll need to create a new architecture that mirrors the existing system's functionality. This plan outlines a step-by-step process for building the new system.

-----

## 🏗️ **Architectural Plan**

### **Overview**

The new system will consist of a **Next.js frontend** for the user interface and a **Python API backend** to serve data. The backend will be responsible for reading, processing, and writing data to CSV files, while the frontend will handle state management and rendering.

### **Technology Stack**

  * **Frontend**: Next.js (for React), React-Query (for data fetching and caching), Redux Toolkit (for global state management).
  * **Backend**: FastAPI (a modern, fast Python web framework), Pandas (for data manipulation with CSVs), Pydantic (for data validation and serialization).
  * **Data Storage**: CSV files.

-----

## 📋 **Step-by-Step Implementation Plan**

### **Step 1: Backend Setup (Python/FastAPI)**

1.  **Project Setup**: Create a new Python project. Install the necessary libraries:
    ```bash
    pip install "fastapi[all]" uvicorn pandas pydantic
    ```
2.  **CSV Data Models**: Create a `data/` directory to store your CSV files. Create files for each of your key data entities: `employees.csv`, `shifts.csv`, `assignments.csv`, `flex_requests.csv`, etc.
      * **Example `employees.csv`:**
        ```csv
        id,name,code
        1,John Doe,JD
        2,Jane Smith,JS
        ```
3.  **API Structure**: Mimic the REST API routes from the original Rails application.
      * Create a file, e.g., `main.py`, that will contain your FastAPI application.
      * Define API endpoints for the main views, data loading, and updates.
      * **Example Endpoint (`main.py`):**
        ```python
        from fastapi import FastAPI
        import pandas as pd

        app = FastAPI()

        @app.get("/rosterboard/data")
        def get_rosterboard_data():
            assignments = pd.read_csv("data/assignments.csv").to_dict(orient="records")
            # Read other CSVs and combine data
            return {"assignments": assignments}
        ```
4.  **Data Processing Logic**: Create a new directory, e.g., `services/`, for your data processing logic. This will mirror the Rails `app/services/rosterboard/` and `app/utils/commands/` directories.
      * Create a function, e.g., `services/builder.py`, to load and structure the data from the CSV files into a JSON-like format.
      * Create functions, e.g., `services/commands.py`, to handle write operations (e.g., creating, updating, or deleting assignments) that will modify the CSV files. Use Pandas to perform these modifications.

-----

### **Step 2: Frontend Setup (Next.js)**

1.  **Project Setup**: Create a new Next.js project.
    ```bash
    npx create-next-app rosterboard-frontend
    ```
    Install additional libraries:
    ```bash
    npm install @tanstack/react-query @reduxjs/toolkit react-redux
    ```
2.  **Folder Structure**: Recreate the key folder structure from the original React application.
    ```
    FE/
    ├── components/           # React UI components
    ├── hooks/                # Custom hooks for data fetching
    ├── store/                # Redux Toolkit slices
    ├── pages/                # Next.js pages
    └── services/             # API client functions
    ```
3.  **Data Fetching**: Use **React-Query** for server-side data fetching and client-side caching.
      * Create a custom hook, e.g., `hooks/useRosterboardData.js`, to fetch the data from your FastAPI backend.
4.  **State Management**: Use **Redux Toolkit** to manage the global state of the rosterboard.
      * Create a slice, e.g., `store/rosterboardSlice.js`, to hold data like `employeeLines`, `shiftLines`, and `assignments`. The data fetched from the API will be normalized and stored here, similar to the original system.
5.  **Component Implementation**: Build the React components to display the rosterboard.
      * Create a main `Board` component that fetches data using your React-Query hook and then renders sub-components like `EmployeeLine` and `ShiftLine`.
      * Implement components for `EmployeeCell` and `ShiftCell` to display the data.

-----

### **Step 3: Connecting Frontend and Backend**

1.  **API Client**: Create a service file, e.g., `services/rosterboardAPI.js`, to handle all API calls to your FastAPI backend.
2.  **Integrate Redux and React-Query**:
      * In your main `Board` component, use the React-Query hook to fetch data.
      * Upon successful fetching, dispatch a Redux action to populate the Redux store with the normalized data.
      * Use `useSelector` hooks in your child components (`EmployeeLine`, `EmployeeCell`) to get the required data from the Redux store, ensuring efficient rendering.
3.  **Update Operations**: For actions like drag-and-drop assignments, create functions that:
      * Dispatch a Redux action to optimistically update the state.
      * Call an API endpoint on your FastAPI backend (e.g., a `POST` request to `/rosterboard/assignments`) to persist the change in the CSV file.
      * Use React-Query's `useMutation` to handle these updates and trigger re-fetching of data on success.

-----

### **Step 4: Refinement and Advanced Features**

1.  **Testing**: Implement tests for both the backend and frontend.
      * **Backend**: Use Python's `pytest` to test your API endpoints and data processing logic.
      * **Frontend**: Use a testing library like Jest and React Testing Library to test your components and hooks.
2.  **Styling**: Use a CSS framework like Tailwind CSS or a CSS-in-JS library to style your components and ensure a responsive design.
3.  **Drag and Drop**: Use a library like `react-beautiful-dnd` or `@dnd-kit` to implement the drag-and-drop functionality for assignments, mirroring the original system.
4.  **Error Handling**: Implement robust error handling on both the frontend and backend to gracefully handle scenarios like failed API calls or invalid data.