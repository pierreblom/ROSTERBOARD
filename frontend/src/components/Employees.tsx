'use client';

import React, { useState } from 'react';

interface Employee {
  id: string;
  name: string;
  employeeNumber: string;
  address?: string;
  status?: string;
}

interface EditEmployeeModalProps {
  employee: Employee | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (employee: Employee) => void;
}

const EditEmployeeModal: React.FC<EditEmployeeModalProps> = ({ employee, isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState<Employee>({
    id: '',
    name: '',
    employeeNumber: '',
    address: '',
    status: ''
  });

  React.useEffect(() => {
    if (employee) {
      setFormData(employee);
    }
  }, [employee]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Edit Employee</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Employee Number
            </label>
            <input
              type="text"
              name="employeeNumber"
              value={formData.employeeNumber}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address
            </label>
            <textarea
              name="address"
              value={formData.address || ''}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <input
              type="text"
              name="status"
              value={formData.status || ''}
              onChange={handleChange}
              placeholder="e.g., Active, Out of service"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Employees: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('The Pimpelaer');
  const [includeOutOfService, setIncludeOutOfService] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Sample employee data
  const [employees, setEmployees] = useState<Employee[]>([
    {
      id: '1',
      name: 'Ms. Carla Beekhuis',
      employeeNumber: '551-6',
      address: 'Parallel Street 2, 7141DC Greenlo'
    },
    {
      id: '2',
      name: 'Mr. Maarten Botterhuis',
      employeeNumber: '231-1',
      address: 'Fivel Street 9, 9673CW Winschoten'
    },
    {
      id: '3',
      name: 'Mr. Kees Brandsema',
      employeeNumber: '445-2',
      address: 'Bieremalaan 73, 2497AX The Hague'
    },
    {
      id: '4',
      name: 'Ms. Sabine de Wit',
      employeeNumber: '332-8',
      address: 'Emmasingel 74, 7141WP Greenlo'
    },
    {
      id: '5',
      name: 'Ms. Danielle Donker',
      employeeNumber: '667-3',
      address: 'Balk Street 4-I-D, 1237AB Haarlem'
    },
    {
      id: '6',
      name: 'Ms. Blauw van Draet',
      employeeNumber: '889-1',
      address: 'Parallel Street 2, 7141DC Greenlo'
    },
    {
      id: '7',
      name: 'Mr. Kevin Elfring',
      employeeNumber: '112-5',
      address: 'Abraham Strick Street 21, 7521ES Enschede'
    },
    {
      id: '8',
      name: 'Ms. Fietje Fysio',
      employeeNumber: '334-7',
      address: 'Groningen Harbor 16, 3433PE Nieuwegein'
    },
    {
      id: '9',
      name: 'Mr. Guus Geluk',
      employeeNumber: '556-9',
      address: 'Parallel Street 2, 7141DC Greenlo'
    },
    {
      id: '10',
      name: 'Mr. Dominee Groenewoud',
      employeeNumber: '778-4',
      address: 'Tricot 4, 7101AA Winterswijk'
    },
    {
      id: '11',
      name: 'Ms. Jacoba Jacobsen',
      employeeNumber: '990-2',
      address: 'Parallel Street 2, 7141DC Greenlo'
    },
    {
      id: '12',
      name: 'Mr. Piet Jansen',
      employeeNumber: '223-6',
      address: 'Parallel Street 2, 7141DC Greenlo'
    }
  ]);

  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.employeeNumber.includes(searchTerm)
  );

  const handleEditEmployee = (employee: Employee) => {
    setEditingEmployee(employee);
    setIsEditModalOpen(true);
  };

  const handleSaveEmployee = (updatedEmployee: Employee) => {
    setEmployees(prevEmployees =>
      prevEmployees.map(emp =>
        emp.id === updatedEmployee.id ? updatedEmployee : emp
      )
    );
  };

  const handleCloseModal = () => {
    setIsEditModalOpen(false);
    setEditingEmployee(null);
  };

  return (
    <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="mb-4 lg:mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">Employee Overview</h1>
        <div className="text-sm text-gray-500">
          {selectedTeam} {'>>'} Employees
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 lg:p-6">
        <div className="space-y-4">
          {/* Search Bar */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Find employees by typing their name or employee number
            </label>
            <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search employees..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={includeOutOfService}
                  onChange={(e) => setIncludeOutOfService(e.target.checked)}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">Also out of service</span>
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
                value="All employees"
                checked={selectedTeam === 'All employees'}
                onChange={(e) => setSelectedTeam(e.target.value)}
                className="mr-2"
              />
              <span className="text-sm text-gray-700">All employees</span>
            </label>
          </div>
        </div>
      </div>

      {/* Employee List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="overflow-hidden">
          {filteredEmployees.map((employee) => (
            <div
              key={employee.id}
              className="flex flex-col sm:flex-row sm:items-center p-4 border-b border-gray-100 hover:bg-gray-50 space-y-3 sm:space-y-0"
            >
              {/* Employee Icon and Info */}
              <div className="flex items-center space-x-4 flex-1">
                <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-gray-600 text-sm">👤</span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-medium text-gray-900 truncate">{employee.name}</h3>
                    {employee.status && (
                      <span className="text-yellow-600">⚠️</span>
                    )}
                  </div>
                  <div className="text-sm text-gray-500">
                    Employee #{employee.employeeNumber}
                  </div>
                  <div className="text-sm text-gray-500 truncate">
                    {employee.address || 'No address provided'}
                  </div>
                  {employee.status && (
                    <div className="text-sm text-yellow-600 mt-1">
                      {employee.status}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 self-end sm:self-auto">
                <button 
                  onClick={() => handleEditEmployee(employee)}
                  className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg border border-purple-200"
                  title="Edit employee"
                >
                  ✏️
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
          Absence report Employees vs. Contracts Membership management
        </div>
        <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
          <button className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700">
            Print
          </button>
          <button className="w-full sm:w-auto px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
            New Employee
          </button>
        </div>
      </div>

      {/* Edit Employee Modal */}
      <EditEmployeeModal
        employee={editingEmployee}
        isOpen={isEditModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveEmployee}
      />
    </div>
  );
};

export default Employees; 