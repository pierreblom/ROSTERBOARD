'use client';

import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { useRosterboardData } from '@/hooks/useRosterboardData';
import EmployeeLine from './EmployeeLine';
import ShiftLine from './ShiftLine';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

interface BoardProps {
  unitId?: number;
  periodId?: number;
}

const Board: React.FC<BoardProps> = ({ unitId, periodId }) => {
  const { isLoading, error, data } = useRosterboardData(unitId, periodId);
  const { employeeLines, shiftLines } = useSelector((state: RootState) => state.rosterboard);

  console.log('Board - isLoading:', isLoading, 'error:', error, 'data:', data);
  console.log('Board - Redux state:', { employeeLines, shiftLines });
  console.log('Board - unitId:', unitId, 'periodId:', periodId);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error.message} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Debug info removed */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <div className="min-w-full">
              {/* Header Row */}
              <div className="bg-gray-100 border-b border-gray-200">
                <div className="flex">
                  <div className="w-48 p-4 font-semibold text-gray-700">
                    Employee / Shift
                  </div>
                  {/* Date headers would go here */}
                  <div className="flex-1 p-4 font-semibold text-gray-700">
                    Assignments
                  </div>
                </div>
              </div>

              {/* Employee Lines */}
              <div className="divide-y divide-gray-200">
                {employeeLines.length > 0 ? (
                  employeeLines.map((employeeLine) => (
                    <EmployeeLine
                      key={employeeLine.employee.id}
                      employeeLine={employeeLine}
                    />
                  ))
                ) : (
                  <div className="p-4 text-gray-500 text-center">
                    No employee lines available
                  </div>
                )}
              </div>

              {/* Shift Lines */}
              <div className="divide-y divide-gray-200 border-t-2 border-gray-300">
                {shiftLines.length > 0 ? (
                  shiftLines.map((shiftLine) => (
                    <ShiftLine
                      key={shiftLine.shift.id}
                      shiftLine={shiftLine}
                    />
                  ))
                ) : (
                  <div className="p-4 text-gray-500 text-center">
                    No shift lines available
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Board; 