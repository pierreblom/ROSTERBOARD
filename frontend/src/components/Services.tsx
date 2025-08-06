'use client';

import React, { useState } from 'react';

interface Service {
  id: string;
  name: string;
  duration: string;
  description: string;
  category: 'night' | 'morning' | 'afternoon' | 'evening';
  schedule: Record<string, boolean>;
}

const Services: React.FC = () => {
  const [currentWeek, setCurrentWeek] = useState(32);

  const services: Service[] = [
    {
      id: '1',
      name: 'Evening & Night Weekend N1',
      duration: '~07:00',
      description: 'Nursing in the night',
      category: 'night',
      schedule: {
        'mon': true,
        'tue': true,
        'wed': true,
        'thu': true,
        'fri': true,
        'sat': true,
        'sun': true
      }
    },
    {
      id: '2',
      name: 'Morning Care Shift',
      duration: '~08:00',
      description: 'Morning care services',
      category: 'morning',
      schedule: {
        'mon': true,
        'tue': true,
        'wed': true,
        'thu': true,
        'fri': true,
        'sat': false,
        'sun': false
      }
    },
    {
      id: '3',
      name: 'Afternoon Nursing',
      duration: '~08:00',
      description: 'Afternoon nursing services',
      category: 'afternoon',
      schedule: {
        'mon': true,
        'tue': true,
        'wed': true,
        'thu': true,
        'fri': true,
        'sat': false,
        'sun': false
      }
    },
    {
      id: '4',
      name: 'Evening Care',
      duration: '~08:00',
      description: 'Evening care services',
      category: 'evening',
      schedule: {
        'mon': true,
        'tue': true,
        'wed': true,
        'thu': true,
        'fri': true,
        'sat': true,
        'sun': true
      }
    }
  ];

  const categories = [
    { id: 'night', name: 'Night', color: 'bg-gray-800' },
    { id: 'morning', name: 'Morning', color: 'bg-green-500' },
    { id: 'afternoon', name: 'Afternoon', color: 'bg-blue-500' },
    { id: 'evening', name: 'Evening', color: 'bg-purple-500' }
  ];

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dayKeys = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

  const getCategoryColor = (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.color : 'bg-gray-500';
  };

  // Mobile view component
  const MobileView = () => (
    <div className="lg:hidden space-y-4 p-4">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Services of team The Pimpelaer
        </h1>
        <div className="text-sm text-gray-500">
          The Pimpelaer {'>>'} Services
        </div>
      </div>

      {/* Week Navigation */}
      <div className="flex items-center justify-between bg-white rounded-lg p-4 shadow-sm">
        <button className="p-2 hover:bg-gray-100 rounded">{'◀'}</button>
        <h2 className="text-lg font-semibold text-gray-900">Week {currentWeek}</h2>
        <button className="p-2 hover:bg-gray-100 rounded">{'▶'}</button>
      </div>

      {/* Services by Category */}
      <div className="space-y-4">
        {categories.map((category) => {
          const categoryServices = services.filter(service => service.category === category.id);
          
          if (categoryServices.length === 0) return null;

          return (
            <div key={category.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="p-4 bg-gray-50">
                <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
              </div>
              
              {categoryServices.map((service) => (
                <div key={service.id} className="p-4 border-b border-gray-100 last:border-b-0">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-gray-900">{service.name}</h4>
                      <span className={`px-2 py-1 rounded text-xs text-white ${getCategoryColor(service.category)}`}>
                        {service.duration}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{service.description}</p>
                    
                    {/* Schedule Grid */}
                    <div className="flex items-center justify-center space-x-1">
                      {dayKeys.map((day, index) => (
                        <div
                          key={day}
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                            service.schedule[day]
                              ? 'bg-purple-500 text-white'
                              : 'bg-gray-200 text-gray-400'
                          }`}
                        >
                          {days[index]}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );

  // Desktop view component
  const DesktopView = () => (
    <div className="hidden lg:flex h-full">
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Services of team The Pimpelaer
          </h1>
          <div className="text-sm text-gray-500">
            The Pimpelaer {'>>'} Services
          </div>
        </div>

        {/* Week Navigation */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-gray-100 rounded">{'◀'}</button>
              <h2 className="text-xl font-semibold text-gray-900">Week {currentWeek}</h2>
              <button className="p-2 hover:bg-gray-100 rounded">{'▶'}</button>
            </div>
          </div>
        </div>

        {/* Services by Category */}
        <div className="flex-1 overflow-y-auto">
          {categories.map((category) => {
            const categoryServices = services.filter(service => service.category === category.id);
            
            if (categoryServices.length === 0) return null;

            return (
              <div key={category.id} className="border-b border-gray-200">
                <div className="p-4 bg-gray-50">
                  <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                </div>
                
                {categoryServices.map((service) => (
                  <div key={service.id} className="p-4 border-b border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-medium text-gray-900">{service.name}</h4>
                          <span className={`px-2 py-1 rounded text-xs text-white ${getCategoryColor(service.category)}`}>
                            {service.duration}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{service.description}</p>
                      </div>
                      
                      {/* Schedule Grid */}
                      <div className="flex items-center space-x-2">
                        {dayKeys.map((day, index) => (
                          <div
                            key={day}
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                              service.schedule[day]
                                ? 'bg-purple-500 text-white'
                                : 'bg-gray-200 text-gray-400'
                            }`}
                          >
                            {days[index]}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
        {/* Search */}
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <input
              type="text"
              placeholder="Search in the Ons{'®'} Suite..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
          </div>
        </div>

        {/* Details */}
        <div className="flex-1 p-4 space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Details about services of team The Pimpelaer
            </h3>
          </div>

          {/* Planned Care vs Scheduled Time */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gray-900 text-base">
                Planned Care vs Scheduled Time
              </h4>
              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                The Pimpelaer
              </span>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium text-gray-900">Week 28 (7-7)</span>
                </div>
                <span className="text-sm text-gray-700 font-medium">Assigned service hours</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="font-medium text-gray-900">Week 29 (14-7)</span>
                </div>
                <span className="text-sm text-gray-700 font-medium">Care in hours</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium text-gray-900">Week 30 (21-7)</span>
                </div>
                <span className="text-sm text-gray-700 font-medium">Assigned service hours</span>
              </div>
            </div>
            
            <div className="mt-4 pt-3 border-t border-gray-200">
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>Last updated: Today</span>
                <button className="text-purple-600 hover:text-purple-700 font-medium">
                  View Details →
                </button>
              </div>
            </div>
          </div>

          {/* Available Services */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3">
              Available services on Tuesday 5 August
            </h4>
            <p className="text-sm text-gray-600">
              No available services assigned.
            </p>
          </div>

          {/* More Options */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3">More options</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Show the timeline of recent changes.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-full">
      <MobileView />
      <DesktopView />
    </div>
  );
};

export default Services; 