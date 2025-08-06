'use client';

import React from 'react';
import { ShiftLine as ShiftLineType } from '@/types';
import ShiftCell from './ShiftCell';

interface ShiftLineProps {
  shiftLine: ShiftLineType;
}

const ShiftLine: React.FC<ShiftLineProps> = ({ shiftLine }) => {
  return (
    <div className="flex hover:bg-gray-50 transition-colors">
      <div className="w-48 p-4 border-r border-gray-200">
        <ShiftCell shift={shiftLine.shift} />
      </div>
      <div className="flex-1 p-4">
        <div className="flex gap-2">
          {shiftLine.assignments.map((assignment) => (
            <div
              key={assignment.id}
              className="px-3 py-1 bg-green-100 text-green-800 rounded-md text-sm font-medium"
            >
              {assignment.date}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShiftLine; 