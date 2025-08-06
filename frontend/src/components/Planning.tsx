'use client';

import React, { useState } from 'react';

const Planning: React.FC = () => {
  const [currentYear, setCurrentYear] = useState(2025);

  const months = [
    { name: 'January', days: 31, weeks: [1, 2, 3, 4, 5] },
    { name: 'February', days: 28, weeks: [5, 6, 7, 8, 9] },
    { name: 'March', days: 31, weeks: [9, 10, 11, 12, 13] },
    { name: 'April', days: 30, weeks: [13, 14, 15, 16, 17] },
    { name: 'May', days: 31, weeks: [18, 19, 20, 21, 22] },
    { name: 'June', days: 30, weeks: [22, 23, 24, 25, 26] },
    { name: 'July', days: 31, weeks: [26, 27, 28, 29, 30] },
    { name: 'August', days: 31, weeks: [31, 32, 33, 34, 35] },
    { name: 'September', days: 30, weeks: [36, 37, 38, 39, 40] },
    { name: 'October', days: 31, weeks: [40, 41, 42, 43, 44] },
    { name: 'November', days: 30, weeks: [44, 45, 46, 47, 48] },
    { name: 'December', days: 31, weeks: [48, 49, 50, 51, 52] }
  ];

  const getWeekStatus = (week: number) => {
    // Sample status logic - in a real app this would come from your data
    if (week >= 31 && week <= 35) return 'orange'; // August - highlighted
    if (week === 36) return 'orange'; // September week 36
    if (week === 38 || week === 39) return 'blue'; // September weeks 38-39
    if (week === 40) return 'green'; // September week 40
    if (week >= 40 && week <= 44) return 'green'; // October weeks 40-44
    if (week >= 44 && week <= 47) return 'green'; // November weeks 44-47
    return 'gray'; // Default
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'orange': return 'bg-orange-500';
      case 'blue': return 'bg-blue-500';
      case 'green': return 'bg-green-500';
      default: return 'bg-gray-300';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Roster Overview</h1>
        <div className="text-sm text-gray-500">
          The Pimpelaer {'>>'} Roster
        </div>
      </div>

      {/* Year Navigation */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        <button 
          onClick={() => setCurrentYear(currentYear - 1)}
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          {'◀'}
        </button>
        <h2 className="text-2xl font-bold text-gray-900">{currentYear}</h2>
        <button 
          onClick={() => setCurrentYear(currentYear + 1)}
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          {'▶'}
        </button>
      </div>

      {/* Monthly Calendar Grid */}
      <div className="grid grid-cols-3 md:grid-cols-4 gap-6">
        {months.map((month) => (
          <div
            key={month.name}
            className={`bg-white rounded-lg shadow-sm border-2 p-4 ${
              month.name === 'August' ? 'border-orange-500 bg-orange-50' : 'border-gray-200'
            }`}
          >
            <div className="text-center mb-3">
              <h3 className="font-semibold text-gray-900">{month.name}</h3>
              <p className="text-sm text-gray-500">{month.days} days</p>
            </div>
            
            <div className="flex flex-wrap gap-1 justify-center">
              {month.weeks.map((week) => {
                const status = getWeekStatus(week);
                return (
                  <div
                    key={week}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                      status === 'gray' 
                        ? 'bg-gray-300 text-gray-600' 
                        : `${getStatusColor(status)} text-white`
                    }`}
                  >
                    {week}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Legend</h3>
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span className="text-sm text-gray-700">Active/Selected</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span className="text-sm text-gray-700">In Progress</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-sm text-gray-700">Completed</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gray-300 rounded"></div>
            <span className="text-sm text-gray-700">Inactive</span>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-200 pt-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-4">
            <span className="underline cursor-pointer">Flex reports</span>
            <span className="underline cursor-pointer">Leave requests</span>
            <span className="underline cursor-pointer">Take over services overview</span>
            <span className="underline cursor-pointer">Conflicts and signals</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Planning; 