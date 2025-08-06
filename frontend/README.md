# Rosterboard Frontend

This is the Next.js frontend for the Rosterboard employee shift management system.

## Features

- **Modern React with TypeScript**: Built with Next.js 14, React 18, and TypeScript
- **State Management**: Redux Toolkit for global state management
- **Data Fetching**: React Query for server-side data fetching and caching
- **Styling**: Tailwind CSS for modern, responsive design
- **Drag & Drop**: Ready for drag-and-drop functionality with @dnd-kit

## Project Structure

```
src/
├── app/                    # Next.js app directory
├── components/             # React components
│   ├── Board.tsx          # Main rosterboard component
│   ├── EmployeeLine.tsx   # Employee row component
│   ├── EmployeeCell.tsx   # Individual employee cell
│   ├── ShiftLine.tsx      # Shift row component
│   ├── ShiftCell.tsx      # Individual shift cell
│   ├── LoadingSpinner.tsx # Loading state component
│   ├── ErrorMessage.tsx   # Error state component
│   └── Providers.tsx      # Redux and React Query providers
├── hooks/                  # Custom React hooks
│   ├── useRosterboardData.ts      # Data fetching hook
│   └── useAssignmentMutations.ts  # Assignment CRUD hooks
├── services/               # API services
│   └── rosterboardAPI.ts  # API client for backend communication
├── store/                  # Redux store
│   ├── index.ts           # Store configuration
│   └── rosterboardSlice.ts # Rosterboard state slice
└── types/                  # TypeScript type definitions
    └── index.ts           # Data type interfaces
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Create a `.env.local` file in the root directory:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## API Integration

The frontend is designed to work with the FastAPI backend. Make sure the backend is running on the URL specified in your environment variables.

### Key API Endpoints

- `GET /rosterboard/data` - Fetch all rosterboard data
- `POST /rosterboard/assignments` - Create new assignment
- `PUT /rosterboard/assignments/{id}` - Update assignment
- `DELETE /rosterboard/assignments/{id}` - Delete assignment

## State Management

The application uses Redux Toolkit for global state management with the following structure:

- **Employees**: List of all employees
- **Shifts**: List of all shifts
- **Assignments**: List of all assignments
- **EmployeeLines**: Employee data with their assignments
- **ShiftLines**: Shift data with their assignments
- **Loading**: Loading state
- **Error**: Error state

## Data Flow

1. **Initial Load**: `useRosterboardData` hook fetches data from the API
2. **State Update**: Data is stored in Redux store and normalized
3. **Component Rendering**: Components read from Redux store using `useSelector`
4. **User Actions**: Mutations update both Redux store and API
5. **Cache Invalidation**: React Query handles cache updates

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Redux Toolkit** - State management
- **React Query** - Data fetching
- **@dnd-kit** - Drag and drop (ready for implementation)
