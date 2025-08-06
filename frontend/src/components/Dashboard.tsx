'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

const Dashboard: React.FC = () => {
  const router = useRouter();
  const [selectedTeam] = useState('The Pimpelaer');
  const [timeRange, setTimeRange] = useState('short');
  const [graphType, setGraphType] = useState('planned');

  return (
    <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
      {/* Welcome Header */}
      <div className="mb-6 lg:mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
          Welcome to Planning & Rostering
        </h1>
        <h2 className="text-lg lg:text-xl text-gray-600">Dashboard</h2>
      </div>

      {/* Team Information */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 lg:p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Team Information</h3>
        <div className="space-y-3 text-gray-700 text-sm lg:text-base">
          <p>
            <strong>{selectedTeam}</strong> has 42 employees, 9 services, and 16 clients. There are 3 conflicts.
          </p>
          <p>
            Flex team is the main flex team of this team.
          </p>
          <p>
            Additional flex teams of this team are Medication team, Lindelaan (unused), Southwest (unused).
          </p>
          <p>
            Medication team is the core team of this team.
          </p>
        </div>
      </div>

      {/* Graph Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 lg:p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Planned care over the last 4 weeks at {selectedTeam}
        </h3>
        
        {/* Graph Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-8 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="timeRange"
                value="short"
                checked={timeRange === 'short'}
                onChange={(e) => setTimeRange(e.target.value)}
                className="mr-2"
              />
              <span className="text-sm text-gray-700">Short term</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="timeRange"
                value="long"
                checked={timeRange === 'long'}
                onChange={(e) => setTimeRange(e.target.value)}
                className="mr-2"
              />
              <span className="text-sm text-gray-700">Long term</span>
            </label>
          </div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
            <span className="text-sm text-gray-700">Graph of:</span>
            <label className="flex items-center">
              <input
                type="radio"
                name="graphType"
                value="planned"
                checked={graphType === 'planned'}
                onChange={(e) => setGraphType(e.target.value)}
                className="mr-2"
              />
              <span className="text-sm text-gray-700">Planned care</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="graphType"
                value="productivity"
                checked={graphType === 'productivity'}
                onChange={(e) => setGraphType(e.target.value)}
                className="mr-2"
              />
              <span className="text-sm text-gray-700">Productivity</span>
            </label>
          </div>
        </div>

        {/* Graph */}
        <div className="bg-gray-50 rounded-lg p-4 lg:p-6 h-48 lg:h-64 flex items-end justify-between overflow-x-auto">
          <div className="flex flex-col justify-between h-full">
            <div className="text-sm text-gray-600">Hours</div>
            <div className="text-sm text-gray-600">0h</div>
          </div>
          <div className="flex-1 flex items-end justify-between px-4">
            <div className="flex flex-col items-center space-y-2">
              <div className="w-16 bg-purple-500 rounded-t h-20"></div>
              <div className="text-xs text-gray-600">Week 28 (7-7)</div>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="w-16 bg-purple-500 rounded-t h-32"></div>
              <div className="text-xs text-gray-600">Week 29 (14-7)</div>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="w-16 bg-purple-500 rounded-t h-24"></div>
              <div className="text-xs text-gray-600">Week 30 (21-7)</div>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="w-16 bg-purple-500 rounded-t h-28"></div>
              <div className="text-xs text-gray-600">Week 31 (28-7)</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button 
            onClick={() => router.push('/management')}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left transition-colors duration-200 hover:border-purple-300 hover:shadow-sm"
          >
            <div className="text-lg mb-2">⚙️</div>
            <div className="text-sm font-medium text-gray-900">Team Settings</div>
          </button>
          <button 
            onClick={() => router.push('/planning')}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left transition-colors duration-200 hover:border-purple-300 hover:shadow-sm"
          >
            <div className="text-lg mb-2">🔍</div>
            <div className="text-sm font-medium text-gray-900">Quickscan</div>
          </button>
          <button 
            onClick={() => router.push('/clients')}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left transition-colors duration-200 hover:border-purple-300 hover:shadow-sm"
          >
            <div className="text-lg mb-2">👤</div>
            <div className="text-sm font-medium text-gray-900">Clients without team</div>
          </button>
          <button 
            onClick={() => router.push('/planning')}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left transition-colors duration-200 hover:border-purple-300 hover:shadow-sm"
          >
            <div className="text-lg mb-2">🏖️</div>
            <div className="text-sm font-medium text-gray-900">Holiday overview</div>
          </button>
          <button 
            onClick={() => router.push('/employees')}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left transition-colors duration-200 hover:border-purple-300 hover:shadow-sm"
          >
            <div className="text-lg mb-2">👥</div>
            <div className="text-sm font-medium text-gray-900">Employees per Client</div>
          </button>
          <button 
            onClick={() => router.push('/clients')}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left transition-colors duration-200 hover:border-purple-300 hover:shadow-sm"
          >
            <div className="text-lg mb-2">📞</div>
            <div className="text-sm font-medium text-gray-900">Call list</div>
          </button>
          <button 
            onClick={() => router.push('/management')}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left transition-colors duration-200 hover:border-purple-300 hover:shadow-sm"
          >
            <div className="text-lg mb-2">🚗</div>
            <div className="text-sm font-medium text-gray-900">Travel time statistics</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 