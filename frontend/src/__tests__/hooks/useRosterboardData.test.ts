import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useRosterboardData } from '../../hooks/useRosterboardData'

// Mock the API service
jest.mock('../../services/rosterboardAPI', () => ({
  fetchRosterboardData: jest.fn(),
}))

const createTestQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  })
}

const renderHookWithProviders = (hook: () => any) => {
  const queryClient = createTestQueryClient()
  
  return renderHook(hook, {
    wrapper: ({ children }) => (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    ),
  })
}

describe('useRosterboardData Hook', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('returns loading state initially', () => {
    const { result } = renderHookWithProviders(() => useRosterboardData())
    
    expect(result.current.isLoading).toBe(true)
    expect(result.current.isError).toBe(false)
    expect(result.current.data).toBeUndefined()
  })

  it('returns data when API call succeeds', async () => {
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

    const { result } = renderHookWithProviders(() => useRosterboardData())

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
      expect(result.current.isError).toBe(false)
      expect(result.current.data).toEqual(mockData)
    })
  })

  it('returns error state when API call fails', async () => {
    const { fetchRosterboardData } = require('../../services/rosterboardAPI')
    fetchRosterboardData.mockRejectedValue(new Error('API Error'))

    const { result } = renderHookWithProviders(() => useRosterboardData())

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
      expect(result.current.isError).toBe(true)
      expect(result.current.error).toBeDefined()
    })
  })

  it('caches data and refetches when needed', async () => {
    const mockData = {
      employees: [],
      shifts: [],
      assignments: [],
      flex_requests: [],
    }

    const { fetchRosterboardData } = require('../../services/rosterboardAPI')
    fetchRosterboardData.mockResolvedValue(mockData)

    const { result, rerender } = renderHookWithProviders(() => useRosterboardData())

    await waitFor(() => {
      expect(result.current.data).toEqual(mockData)
    })

    // Rerender should use cached data
    rerender()
    
    expect(fetchRosterboardData).toHaveBeenCalledTimes(1)
  })

  it('handles network errors gracefully', async () => {
    const { fetchRosterboardData } = require('../../services/rosterboardAPI')
    fetchRosterboardData.mockRejectedValue(new Error('Network Error'))

    const { result } = renderHookWithProviders(() => useRosterboardData())

    await waitFor(() => {
      expect(result.current.isError).toBe(true)
      expect(result.current.error?.message).toBe('Network Error')
    })
  })

  it('provides refetch function', async () => {
    const mockData = {
      employees: [],
      shifts: [],
      assignments: [],
      flex_requests: [],
    }

    const { fetchRosterboardData } = require('../../services/rosterboardAPI')
    fetchRosterboardData.mockResolvedValue(mockData)

    const { result } = renderHookWithProviders(() => useRosterboardData())

    await waitFor(() => {
      expect(result.current.data).toEqual(mockData)
    })

    expect(typeof result.current.refetch).toBe('function')
  })
}) 