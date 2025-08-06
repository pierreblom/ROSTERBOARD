'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Board from '@/components/Board';
import UnitSelector from '@/components/UnitSelector';
import PeriodSelector from '@/components/PeriodSelector';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorMessage from '@/components/ErrorMessage';

interface Unit {
  id: number;
  name: string;
  code: string;
}

interface Period {
  id: number;
  unit_id: number;
  year: number;
  number: number;
  start_date: string;
  end_date: string;
}

export default function UnitRosterboardPage() {
  const params = useParams();
  const unitId = parseInt(params.unit_id as string);
  
  const [unit, setUnit] = useState<Unit | null>(null);
  const [periods, setPeriods] = useState<Period[]>([]);
  const [selectedPeriodId, setSelectedPeriodId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  console.log('UnitRosterboardPage - unitId:', unitId);

  // Load unit and periods on component mount
  useEffect(() => {
    const loadUnitData = async () => {
      try {
        console.log('Loading unit data for unitId:', unitId);
        setLoading(true);
        setError(null);

        // Load unit details
        console.log('Fetching units...');
        const unitResponse = await fetch(`http://localhost:8000/api/units`);
        console.log('Unit response status:', unitResponse.status);
        const unitData = await unitResponse.json();
        console.log('Unit data:', unitData);
        const currentUnit = unitData.units.find((u: Unit) => u.id === unitId);
        
        if (!currentUnit) {
          throw new Error(`Unit with ID ${unitId} not found`);
        }
        
        console.log('Current unit:', currentUnit);
        setUnit(currentUnit);

        // Load periods for this unit
        console.log('Fetching periods for unit:', unitId);
        const periodsResponse = await fetch(`http://localhost:8000/api/units/${unitId}/periods`);
        console.log('Periods response status:', periodsResponse.status);
        const periodsData = await periodsResponse.json();
        console.log('Periods data:', periodsData);
        setPeriods(periodsData.periods);

        // Set first period as default if available
        if (periodsData.periods.length > 0) {
          console.log('Setting first period as default:', periodsData.periods[0]);
          setSelectedPeriodId(periodsData.periods[0].id);
        }

      } catch (err) {
        console.error('Error loading unit data:', err);
        setError(err instanceof Error ? err.message : 'Failed to load unit data');
      } finally {
        console.log('Setting loading to false');
        setLoading(false);
      }
    };

    if (unitId) {
      loadUnitData();
    }
  }, [unitId]);

  console.log('UnitRosterboardPage - loading:', loading, 'error:', error, 'unit:', unit, 'periods:', periods, 'selectedPeriodId:', selectedPeriodId);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <LoadingSpinner />
        <p className="mt-4 text-gray-600">Loading unit data...</p>
        <p className="text-sm text-gray-500">Unit ID: {unitId}</p>
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (!unit) {
    return <ErrorMessage message="Unit not found" />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {unit.name} Rosterboard
          </h1>
          {/* Removed Unit Code line */}
        </div>

        <div className="mb-6 flex flex-wrap gap-4 items-center">
          <UnitSelector 
            currentUnitId={unitId} 
            onUnitChange={(newUnitId) => {
              // Navigate to new unit
              window.location.href = `/${newUnitId}`;
            }} 
            labelClassName="text-gray-900" // dark text for label
            selectClassName="text-gray-900" // dark text for select
          />
          
          {periods.length > 0 && (
            <PeriodSelector
              periods={periods}
              selectedPeriodId={selectedPeriodId}
              onPeriodChange={setSelectedPeriodId}
              labelClassName="text-gray-900" // dark text for label
              selectClassName="text-gray-900" // dark text for select
            />
          )}
        </div>

        {selectedPeriodId ? (
          <Board 
            unitId={unitId} 
            periodId={selectedPeriodId}
            key={`${unitId}-${selectedPeriodId}`} // Force re-render when unit/period changes
          />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">No periods available for this unit.</p>
          </div>
        )}
      </div>
    </div>
  );
} 