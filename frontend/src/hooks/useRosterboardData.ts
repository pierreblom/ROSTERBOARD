import { useQuery } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { rosterboardAPI } from '@/services/rosterboardAPI';
import { setRosterboardData, setError } from '@/store/rosterboardSlice';
import { RosterboardData } from '@/types';

export const useRosterboardData = (unitId?: number, periodId?: number) => {
  const dispatch = useDispatch();

  console.log('useRosterboardData - unitId:', unitId, 'periodId:', periodId);

  return useQuery({
    queryKey: ['rosterboard-data', unitId, periodId],
    queryFn: async (): Promise<RosterboardData> => {
      console.log('Fetching data for unit:', unitId, 'period:', periodId);
      try {
        let data: RosterboardData;
        
        if (unitId && periodId) {
          // Use new API endpoint for specific unit and period
          console.log('Using new API endpoint');
          data = await rosterboardAPI.getRosterboardDataForUnitPeriod(unitId, periodId);
        } else {
          // Use legacy endpoint for backward compatibility
          console.log('Using legacy API endpoint');
          data = await rosterboardAPI.getRosterboardData();
        }
        
        console.log('Data received:', data);
        console.log('Data structure check:', {
          employees: data.employees?.length || 0,
          shifts: data.shifts?.length || 0,
          assignments: data.assignments?.length || 0,
          employeeLines: data.employeeLines?.length || 0,
          shiftLines: data.shiftLines?.length || 0,
        });
        
        dispatch(setRosterboardData(data));
        console.log('Data dispatched to Redux');
        return data;
      } catch (error) {
        console.error('Error in useRosterboardData:', error);
        const errorMessage = error instanceof Error ? error.message : 'Failed to fetch rosterboard data';
        dispatch(setError(errorMessage));
        throw error;
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3,
    enabled: Boolean(unitId && periodId && unitId > 0 && periodId > 0), // Only run if we have valid unitId and periodId
  });
}; 