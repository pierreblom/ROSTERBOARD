'use client';

import React from 'react';
import { Shift } from '@/types';

interface ShiftCellProps {
  shift: Shift;
}

const ShiftCell: React.FC<ShiftCellProps> = ({ shift }) => {
  return (
    <div className="flex items-center space-x-3">
      <div 
        className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-sm"
        style={{ backgroundColor: shift.color || '#10B981' }}
      >
        {shift.name.charAt(0)}
      </div>
      <div>
        <div className="font-medium text-gray-900">{shift.name}</div>
        <div className="text-sm text-gray-500">
          {shift.start_time} - {shift.end_time}
        </div>
      </div>
    </div>
  );
};

export default ShiftCell; 