'use client';

import React, { useState } from 'react';

interface Client {
  id: string;
  name: string;
  clientNumber: string;
  address: string;
  status?: string;
}

const Clients: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('The Pimpelaer');
  const [includeFromCare, setIncludeFromCare] = useState(false);

  // Sample client data
  const clients: Client[] = [
    {
      id: '1',
      name: 'Ms. B Abara',
      clientNumber: '868',
      address: 'Parallel Street 2, 7141DC Greenlo'
    },
    {
      id: '2',
      name: 'Mr. B Abbas',
      clientNumber: '63',
      address: 'Fivel Street 9, 9673CW Winschoten',
      status: 'Admitted'
    },
    {
      id: '3',
      name: 'Mr. E Altena',
      clientNumber: '823',
      address: 'Bieremalaan 73, 2497AX The Hague'
    },
    {
      id: '4',
      name: 'Ms. B. Bakker',
      clientNumber: '20',
      address: 'Emmasingel 74, 7141WP Greenlo'
    },
    {
      id: '5',
      name: 'Mr. B van den Bals',
      clientNumber: '256',
      address: 'Balk Street 4-I-D, 1237AB Haarlem'
    },
    {
      id: '6',
      name: 'Ms. JHJ Bartels - Giezen',
      clientNumber: '440',
      address: 'Parallel Street 2, 7141DC Greenlo'
    },
    {
      id: '7',
      name: 'Mr. T. Bergman',
      clientNumber: '197',
      address: 'Abraham Strick Street 21, 7521ES Enschede'
    },
    {
      id: '8',
      name: 'Mr. F. de Boer',
      clientNumber: '329',
      address: '50, 7523XD'
    },
    {
      id: '9',
      name: 'Mr. J. de Hoop',
      clientNumber: '444',
      address: 'Groningen Harbor 16, 3433PE Nieuwegein'
    },
    {
      id: '10',
      name: 'Mr. K de Grote',
      clientNumber: '489',
      address: 'Parallel Street 2, 7141DC Greenlo'
    },
    {
      id: '11',
      name: 'Mr. G Nijman',
      clientNumber: '1101',
      address: 'Tricot 4, 7101AA Winterswijk'
    },
    {
      id: '12',
      name: 'Ms. C van Oosten',
      clientNumber: '591',
      address: 'Parallel Street 2, 7141DC Greenlo'
    }
  ];

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.clientNumber.includes(searchTerm)
  );

  return (
    <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="mb-4 lg:mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">Client Overview</h1>
        <div className="text-sm text-gray-500">
          {selectedTeam} {'>>'} Clients
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 lg:p-6">
        <div className="space-y-4">
          {/* Search Bar */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Find clients by typing their name or client number
            </label>
            <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search clients..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={includeFromCare}
                  onChange={(e) => setIncludeFromCare(e.target.checked)}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">Also from care</span>
              </label>
            </div>
          </div>

          {/* Team Selection */}
          <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="team"
                value="The Pimpelaer"
                checked={selectedTeam === 'The Pimpelaer'}
                onChange={(e) => setSelectedTeam(e.target.value)}
                className="mr-2"
              />
              <span className="text-sm text-gray-700">The Pimpelaer</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="team"
                value="All clients"
                checked={selectedTeam === 'All clients'}
                onChange={(e) => setSelectedTeam(e.target.value)}
                className="mr-2"
              />
              <span className="text-sm text-gray-700">All clients</span>
            </label>
          </div>
        </div>
      </div>

      {/* Client List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="overflow-hidden">
          {filteredClients.map((client) => (
            <div
              key={client.id}
              className="flex flex-col sm:flex-row sm:items-center p-4 border-b border-gray-100 hover:bg-gray-50 space-y-3 sm:space-y-0"
            >
              {/* Client Icon and Info */}
              <div className="flex items-center space-x-4 flex-1">
                <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-gray-600 text-sm">👤</span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-medium text-gray-900 truncate">{client.name}</h3>
                    {client.status && (
                      <span className="text-green-600">✓</span>
                    )}
                  </div>
                  <div className="text-sm text-gray-500">
                    Client #{client.clientNumber}
                  </div>
                  <div className="text-sm text-gray-500 truncate">
                    {client.address || 'No address provided'}
                  </div>
                  {client.status && (
                    <div className="text-sm text-green-600 mt-1">
                      {client.status}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 self-end sm:self-auto">
                <button className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg">
                  👤
                </button>
                <button className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg">
                  📤
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div className="text-sm text-gray-600 text-center sm:text-left">
          Care plan management Client contracts
        </div>
        <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
          <button className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700">
            Print
          </button>
          <button className="w-full sm:w-auto px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
            New Client
          </button>
        </div>
      </div>
    </div>
  );
};

export default Clients; 