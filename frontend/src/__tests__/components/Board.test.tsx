import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { configureStore } from '@reduxjs/toolkit'
import Board from '../../components/Board'
import rosterboardReducer from '../../store/rosterboardSlice'

// Mock the API service
jest.mock('../../services/rosterboardAPI', () => ({
  fetchRosterboardData: jest.fn(),
}))

const createTestStore = () => {
  return configureStore({
    reducer: {
      rosterboard: rosterboardReducer,
    },
  })
}

const createTestQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  })
}

const renderWithProviders = (component: React.ReactElement) => {
  const store = createTestStore()
  const queryClient = createTestQueryClient()
  
  return render(
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        {component}
      </QueryClientProvider>
    </Provider>
  )
}

describe('Board Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders loading state initially', () => {
    renderWithProviders(<Board />)
    
    expect(screen.getByText(/loading/i)).toBeInTheDocument()
  })

  it('renders error state when API call fails', async () => {
    const { fetchRosterboardData } = require('../../services/rosterboardAPI')
    fetchRosterboardData.mockRejectedValue(new Error('API Error'))

    renderWithProviders(<Board />)

    await waitFor(() => {
      expect(screen.getByText(/error/i)).toBeInTheDocument()
    })
  })

  it('renders rosterboard data when API call succeeds', async () => {
    const mockData = {
      employees: [
        { id: 1, name: 'John Doe', code: 'JD' },
        { id: 2, name: 'Jane Smith', code: 'JS' },
      ],
      shifts: [
        { id: 1, name: 'Morning', start_time: '08:00', end_time: '16:00', color: '#ff0000' },
        { id: 2, name: 'Evening', start_time: '16:00', end_time: '00:00', color: '#00ff00' },
      ],
      assignments: [
        { id: 1, employee_id: 1, shift_id: 1, date: '2024-01-15', status: 'assigned' },
      ],
      flex_requests: [],
    }

    const { fetchRosterboardData } = require('../../services/rosterboardAPI')
    fetchRosterboardData.mockResolvedValue(mockData)

    renderWithProviders(<Board />)

    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument()
      expect(screen.getByText('Jane Smith')).toBeInTheDocument()
      expect(screen.getByText('Morning')).toBeInTheDocument()
      expect(screen.getByText('Evening')).toBeInTheDocument()
    })
  })

  it('displays employee information correctly', async () => {
    const mockData = {
      employees: [
        { id: 1, name: 'John Doe', code: 'JD' },
      ],
      shifts: [
        { id: 1, name: 'Morning', start_time: '08:00', end_time: '16:00', color: '#ff0000' },
      ],
      assignments: [],
      flex_requests: [],
    }

    const { fetchRosterboardData } = require('../../services/rosterboardAPI')
    fetchRosterboardData.mockResolvedValue(mockData)

    renderWithProviders(<Board />)

    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument()
      expect(screen.getByText('JD')).toBeInTheDocument()
    })
  })

  it('displays shift information correctly', async () => {
    const mockData = {
      employees: [
        { id: 1, name: 'John Doe', code: 'JD' },
      ],
      shifts: [
        { id: 1, name: 'Morning', start_time: '08:00', end_time: '16:00', color: '#ff0000' },
      ],
      assignments: [],
      flex_requests: [],
    }

    const { fetchRosterboardData } = require('../../services/rosterboardAPI')
    fetchRosterboardData.mockResolvedValue(mockData)

    renderWithProviders(<Board />)

    await waitFor(() => {
      expect(screen.getByText('Morning')).toBeInTheDocument()
      expect(screen.getByText('08:00 - 16:00')).toBeInTheDocument()
    })
  })

  it('handles empty data gracefully', async () => {
    const mockData = {
      employees: [],
      shifts: [],
      assignments: [],
      flex_requests: [],
    }

    const { fetchRosterboardData } = require('../../services/rosterboardAPI')
    fetchRosterboardData.mockResolvedValue(mockData)

    renderWithProviders(<Board />)

    await waitFor(() => {
      expect(screen.getByText(/no employees found/i)).toBeInTheDocument()
      expect(screen.getByText(/no shifts found/i)).toBeInTheDocument()
    })
  })
}) 