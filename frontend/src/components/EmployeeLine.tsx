'use client';

import React from 'react';
import { EmployeeLine as EmployeeLineType } from '@/types';
import EmployeeCell from './EmployeeCell';

interface EmployeeLineProps {
  employeeLine: EmployeeLineType;
}

const EmployeeLine: React.FC<EmployeeLineProps> = ({ employeeLine }) => {
  return (
    <div className="flex hover:bg-gray-50 transition-colors">
      <div className="w-48 p-4 border-r border-gray-200">
        <EmployeeCell employee={employeeLine.employee} />
      </div>
      <div className="flex-1 p-4">
        <div className="flex gap-2">
          {employeeLine.assignments.map((assignment) => (
            <div
              key={assignment.id}
              className="px-3 py-1 bg-blue-100 text-blue-800 rounded-md text-sm font-medium"
            >
              {assignment.date}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmployeeLine; 