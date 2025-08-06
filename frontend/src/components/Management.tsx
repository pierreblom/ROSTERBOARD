'use client';

import React from 'react';

interface SettingItem {
  id: string;
  name: string;
  icon: string;
  description?: string;
}

const Management: React.FC = () => {
  const applicationSettings: SettingItem[] = [
    {
      id: '1',
      name: 'Application Settings',
      icon: '🔧',
      description: 'Configure application preferences'
    },
    {
      id: '2',
      name: 'Teams',
      icon: '👥',
      description: 'Manage team configurations'
    },
    {
      id: '3',
      name: 'Vehicle',
      icon: '🚗',
      description: 'Vehicle management settings'
    },
    {
      id: '4',
      name: 'Detours',
      icon: '🔄',
      description: 'Route and detour settings'
    },
    {
      id: '5',
      name: 'Relationship Types',
      icon: '🤝',
      description: 'Define relationship categories'
    },
    {
      id: '6',
      name: 'Undesired Combinations',
      icon: '❌',
      description: 'Configure restrictions'
    },
    {
      id: '7',
      name: 'Labels',
      icon: '🏷️',
      description: 'Manage labeling system'
    },
    {
      id: '8',
      name: 'Hour Types',
      icon: '⏰',
      description: 'Define hour categories'
    },
    {
      id: '9',
      name: 'Availability Types',
      icon: '📅',
      description: 'Configure availability options'
    },
    {
      id: '10',
      name: 'Expertise',
      icon: '✅',
      description: 'Manage skill requirements'
    },
    {
      id: '11',
      name: 'Holidays',
      icon: '🎄',
      description: 'Holiday calendar settings'
    }
  ];

  const commandTrails: SettingItem[] = [
    {
      id: '1',
      name: 'System Commands',
      icon: '⚙️',
      description: 'System-level operations'
    },
    {
      id: '2',
      name: 'Commands with Errors',
      icon: '⚠️',
      description: 'Failed command tracking'
    },
    {
      id: '3',
      name: 'Scheduler',
      icon: '🔄',
      description: 'Scheduling operations'
    },
    {
      id: '4',
      name: 'Command Trails',
      icon: '📋',
      description: 'Command history and logs'
    }
  ];

  const systemSettings: SettingItem[] = [
    {
      id: '1',
      name: 'System Settings',
      icon: '⚙️',
      description: 'Core system configuration'
    },
    {
      id: '2',
      name: 'Database',
      icon: '🗄️',
      description: 'Database management'
    },
    {
      id: '3',
      name: 'Backup',
      icon: '💾',
      description: 'Backup and restore'
    },
    {
      id: '4',
      name: 'Logs',
      icon: '📝',
      description: 'System logs and monitoring'
    }
  ];

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">Management</h1>
        <div className="text-sm text-gray-500">
          System administration and configuration
        </div>
      </div>

      {/* Application Settings */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 lg:p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Application Settings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {applicationSettings.map((setting) => (
            <div
              key={setting.id}
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{setting.icon}</span>
                <div>
                  <h3 className="font-medium text-gray-900 text-sm">{setting.name}</h3>
                  {setting.description && (
                    <p className="text-xs text-gray-500 mt-1">{setting.description}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Command Trails */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 lg:p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Command Trails</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {commandTrails.map((setting) => (
            <div
              key={setting.id}
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{setting.icon}</span>
                <div>
                  <h3 className="font-medium text-gray-900 text-sm">{setting.name}</h3>
                  {setting.description && (
                    <p className="text-xs text-gray-500 mt-1">{setting.description}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* System Settings */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 lg:p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">System Settings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {systemSettings.map((setting) => (
            <div
              key={setting.id}
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{setting.icon}</span>
                <div>
                  <h3 className="font-medium text-gray-900 text-sm">{setting.name}</h3>
                  {setting.description && (
                    <p className="text-xs text-gray-500 mt-1">{setting.description}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 lg:p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
            System Backup
          </button>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            View Logs
          </button>
          <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            Health Check
          </button>
          <button className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
            Maintenance Mode
          </button>
        </div>
      </div>
    </div>
  );
};

export default Management; 