'use client';

import React, { useState } from 'react';

interface Service {
  id: string;
  name: string;
  type: 'night' | 'morning' | 'afternoon' | 'evening';
  duration: string;
  description: string;
  assignments: Record<string, string>;
}

interface RosterGridProps {
  unitId?: number;
  periodId?: number;
}

const RosterGrid: React.FC<RosterGridProps> = ({ unitId, periodId }) => {
  const [currentMonth, setCurrentMonth] = useState('September 2025');
  const [currentWeek, setCurrentWeek] = useState(36);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('2025-09-01');
  const [viewMode, setViewMode] = useState<'week' | 'day'>('week');

  // Sample data - in a real app this would come from your API
  const services: Service[] = [
    {
      id: '1',
      name: 'Evening & Night Weekend',
      type: 'night',
      duration: '~07:00',
      description: 'Nursing in the night',
      assignments: {
        '36-1': '07:00',
        '36-2': '07:00',
        '36-3': '07:00',
        '36-4': '07:00',
        '36-5': '07:00',
        '36-6': '07:00',
        '36-7': '07:00',
      }
    },
    {
      id: '2',
      name: 'EVENING SHIFT 1',
      type: 'evening',
      duration: '~08:00',
      description: 'Evening care shift',
      assignments: {
        '36-1': '08:00',
        '36-2': '08:00',
        '36-3': '08:00',
        '36-4': '08:00',
        '36-5': '08:00',
        '36-6': '08:00',
        '36-7': '08:00',
      }
    },
    {
      id: '3',
      name: 'EVENING SHIFT 2',
      type: 'evening',
      duration: '~08:00',
      description: 'Evening care shift',
      assignments: {
        '36-1': '08:00',
        '36-2': '08:00',
        '36-3': '08:00',
        '36-4': '08:00',
        '36-5': '08:00',
        '36-6': '08:00',
        '36-7': '08:00',
      }
    },
    {
      id: '4',
      name: 'AFTERNOON SHIFT Greenlo Nursing',
      type: 'afternoon',
      duration: '~08:00',
      description: 'Afternoon nursing shift',
      assignments: {
        '36-1': '08:00',
        '36-2': '08:00',
        '36-3': '08:00',
        '36-4': '08:00',
        '36-5': '08:00',
        '36-6': '08:00',
        '36-7': '08:00',
      }
    },
    {
      id: '5',
      name: 'MORNING SHIFT Greenlo Care 1',
      type: 'morning',
      duration: '~08:00',
      description: 'Morning care shift',
      assignments: {
        '36-1': '08:00',
        '36-2': '08:00',
        '36-3': '08:00',
        '36-4': '08:00',
        '36-5': '08:00',
        '36-6': '08:00',
        '36-7': '08:00',
      }
    },
  ];

  const weeks = [36, 37, 38, 39, 40];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dates = ['1-9', '2-9', '3-9', '4-9', '5-9', '6-9', '7-9'];

  const getServiceTypeColor = (type: string) => {
    switch (type) {
      case 'night': return 'bg-gray-800 text-white';
      case 'morning': return 'bg-green-500 text-white';
      case 'afternoon': return 'bg-blue-500 text-white';
      case 'evening': return 'bg-purple-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  // Mobile view component - completely redesigned
  const MobileView = () => (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Mobile indicator - remove this in production */}
      <div className="bg-blue-500 text-white text-center py-1 text-xs">
        📱 Mobile View Active
      </div>
      
      {/* Header with navigation */}
      <div className="bg-white border-b border-gray-200 p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-gray-900">📅 Roster</h1>
          <div className="flex space-x-2">
            <button
              onClick={() => setViewMode('week')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                viewMode === 'week' 
                  ? 'bg-purple-600 text-white shadow-sm' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setViewMode('day')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                viewMode === 'day' 
                  ? 'bg-purple-600 text-white shadow-sm' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Day
            </button>
          </div>
        </div>

        {/* Month/Week Navigation */}
        <div className="flex items-center justify-between">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h2 className="text-lg font-semibold text-gray-900">{currentMonth}</h2>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Week View */}
      {viewMode === 'week' && (
        <div className="flex-1 overflow-auto">
          {/* Week Days Header */}
          <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
            <div className="flex">
              {days.map((day, index) => (
                <div key={day} className="flex-1 p-3 text-center border-r border-gray-100 last:border-r-0">
                  <div className="text-sm font-medium text-gray-900">{day}</div>
                  <div className="text-xs text-gray-500">{dates[index]}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Services for the week */}
          <div className="space-y-3 p-4">
            {services.map((service) => (
              <div key={service.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-3 bg-gray-50 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-gray-900 text-sm">{service.name}</h3>
                    <span className={`px-2 py-1 rounded text-xs ${getServiceTypeColor(service.type)}`}>
                      {service.type.charAt(0).toUpperCase() + service.type.slice(1)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{service.description}</p>
                </div>
                
                <div className="flex">
                  {days.map((day, dayIndex) => {
                    const key = `${currentWeek}-${dayIndex + 1}`;
                    const assignment = service.assignments[key];
                    return (
                      <div key={day} className="flex-1 p-3 border-r border-gray-100 last:border-r-0">
                        <div className="text-center">
                          {assignment ? (
                            <div className="bg-purple-100 text-purple-800 rounded-lg p-2 text-sm font-medium">
                              {assignment}
                            </div>
                          ) : (
                            <div className="text-gray-400 text-sm">-</div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Day View */}
      {viewMode === 'day' && (
        <div className="flex-1 overflow-auto">
          {/* Day selector */}
          <div className="bg-white border-b border-gray-200 p-4">
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {days.map((day, index) => (
                <button
                  key={day}
                  onClick={() => setSelectedDate(`2025-09-${index + 1}`)}
                  className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedDate === `2025-09-${index + 1}`
                      ? 'bg-purple-600 text-white shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div>{day}</div>
                  <div className="text-xs">{dates[index]}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Day schedule */}
          <div className="p-4 space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Schedule for {days[parseInt(selectedDate.split('-')[2]) - 1]} {selectedDate.split('-')[2]}-{selectedDate.split('-')[1]}
            </h3>
            
            {/* Time slots */}
            {['06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'].map((time) => (
              <div key={time} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-900">{time}</h4>
                  <button className="text-purple-600 text-sm font-medium hover:text-purple-700">+ Add</button>
                </div>
                
                <div className="space-y-2">
                  {services.filter(service => {
                    const dayIndex = parseInt(selectedDate.split('-')[2]) - 1;
                    const key = `${currentWeek}-${dayIndex + 1}`;
                    return service.assignments[key] === time;
                  }).map((service) => (
                    <div key={service.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-sm">{service.name}</div>
                        <div className="text-xs text-gray-500">{service.description}</div>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs ${getServiceTypeColor(service.type)}`}>
                        {service.type.charAt(0).toUpperCase() + service.type.slice(1)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="w-14 h-14 bg-purple-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-purple-700 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
    </div>
  );

  // Desktop view component
  const DesktopView = () => (
    <div className="hidden lg:flex h-full">
      {/* Left Sidebar - Services */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Team Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">The Pimpelaer</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">👥</span>
              <span className="text-xs text-gray-400">▼</span>
            </div>
          </div>
        </div>

        {/* Flag and Toggle */}
        <div className="p-4 border-b border-gray-200 space-y-3">
          <div className="flex items-center space-x-2">
            <span className="text-lg">🏁</span>
            <span className="text-sm text-gray-600">Flag</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Services alphabetically</span>
            <span className="text-xs text-gray-400">▼</span>
          </div>
        </div>

        {/* Services List */}
        <div className="flex-1 overflow-y-auto">
          {services.map((service) => (
            <div
              key={service.id}
              className="p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900 text-sm">{service.name}</h4>
                <div className={`px-2 py-1 rounded text-xs ${getServiceTypeColor(service.type)}`}>
                  {service.type.charAt(0).toUpperCase() + service.type.slice(1)}
                </div>
              </div>
              <div className="text-xs text-gray-500">
                <div>{service.duration}</div>
                <div>{service.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="flex-1 flex flex-col">
        {/* Month Navigation */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-gray-100 rounded">{'◀'}</button>
              <h2 className="text-xl font-semibold text-gray-900">{currentMonth}</h2>
              <button className="p-2 hover:bg-gray-100 rounded">{'▶'}</button>
            </div>
          </div>
        </div>

        {/* Week Headers */}
        <div className="border-b border-gray-200">
          <div className="flex">
            <div className="w-80"></div> {/* Spacer for service names */}
            {weeks.map((week) => (
              <div key={week} className="flex-1 border-l border-gray-200">
                <div className="bg-gray-50 p-2 text-center font-medium text-sm text-black">
                  Week {week}
                </div>
                <div className="grid grid-cols-7">
                  {days.map((day, index) => (
                    <div key={day} className="p-2 text-center text-xs text-black border-r border-gray-200">
                      <div>{day}</div>
                      <div>{dates[index]}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Service Rows */}
        <div className="flex-1 overflow-y-auto">
          {services.map((service) => (
            <div key={service.id} className="flex border-b border-gray-200">
              {/* Service Name */}
              <div className="w-80 p-4 border-r border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900 text-sm">{service.name}</h4>
                  <div className={`px-2 py-1 rounded text-xs ${getServiceTypeColor(service.type)}`}>
                    {service.type.charAt(0).toUpperCase() + service.type.slice(1)}
                  </div>
                </div>
                <div className="text-xs text-gray-500">
                  <div>{service.duration}</div>
                  <div>{service.description}</div>
                </div>
              </div>

              {/* Week Columns */}
              {weeks.map((week) => (
                <div key={week} className="flex-1 border-l border-gray-200">
                  <div className="grid grid-cols-7 h-full">
                    {days.map((day, dayIndex) => {
                      const key = `${week}-${dayIndex + 1}`;
                      const assignment = service.assignments[key];
                      return (
                        <div
                          key={key}
                          className="p-2 border-r border-gray-200 border-b border-gray-100 hover:bg-blue-50 cursor-pointer flex items-center justify-center"
                        >
                          {assignment && (
                            <div className="text-xs font-medium text-gray-700">
                              {assignment}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-full">
      {/* Mobile View - Show on screens smaller than lg */}
      <div className="block lg:hidden h-full">
        <MobileView />
      </div>
      
      {/* Desktop View - Show only on lg screens and larger */}
      <div className="hidden lg:block h-full">
        <DesktopView />
      </div>
    </div>
  );
};

export default RosterGrid; 