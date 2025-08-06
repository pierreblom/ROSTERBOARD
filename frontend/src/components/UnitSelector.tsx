'use client';

import { useState, useEffect } from 'react';

interface Unit {
  id: number;
  name: string;
  code: string;
}

interface UnitSelectorProps {
  currentUnitId: number;
  onUnitChange: (unitId: number) => void;
  labelClassName?: string;
  selectClassName?: string;
}

export default function UnitSelector({ currentUnitId, onUnitChange, labelClassName = '', selectClassName = '' }: UnitSelectorProps) {
  const [units, setUnits] = useState<Unit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUnits = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch('http://localhost:8000/api/units');
        const data = await response.json();
        setUnits(data.units);
      } catch (err) {
        setError('Failed to load units');
        console.error('Error loading units:', err);
      } finally {
        setLoading(false);
      }
    };

    loadUnits();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center space-x-2">
        <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
        <span className="text-sm text-gray-500">Loading units...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-sm text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-2">
      <label htmlFor="unit-select" className={`text-sm font-medium ${labelClassName}`}>
        Unit:
      </label>
      <select
        id="unit-select"
        value={currentUnitId}
        onChange={(e) => onUnitChange(parseInt(e.target.value))}
        className={`block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md ${selectClassName}`}
      >
        {units.map((unit) => (
          <option key={unit.id} value={unit.id}>
            {unit.name} ({unit.code})
          </option>
        ))}
      </select>
    </div>
  );
} 