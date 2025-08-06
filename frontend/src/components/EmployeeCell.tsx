'use client';

import React from 'react';
import { Employee } from '@/types';

interface EmployeeCellProps {
  employee: Employee;
}

const EmployeeCell: React.FC<EmployeeCellProps> = ({ employee }) => {
  return (
    <div className="flex items-center space-x-3">
      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
        {employee.code}
      </div>
      <div>
        <div className="font-medium text-gray-900">{employee.name}</div>
        <div className="text-sm text-gray-500">{employee.code}</div>
      </div>
    </div>
  );
};

export default EmployeeCell; 