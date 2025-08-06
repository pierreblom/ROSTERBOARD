'use client';

interface Period {
  id: number;
  unit_id: number;
  year: number;
  number: number;
  start_date: string;
  end_date: string;
}

interface PeriodSelectorProps {
  periods: Period[];
  selectedPeriodId: number | null;
  onPeriodChange: (periodId: number) => void;
  labelClassName?: string;
  selectClassName?: string;
}

export default function PeriodSelector({ periods, selectedPeriodId, onPeriodChange, labelClassName = '', selectClassName = '' }: PeriodSelectorProps) {
  if (periods.length === 0) {
    return null;
  }

  const formatPeriodLabel = (period: Period) => {
    const startDate = new Date(period.start_date);
    const endDate = new Date(period.end_date);
    
    return `Period ${period.number} (${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()})`;
  };

  return (
    <div className="flex items-center space-x-2">
      <label htmlFor="period-select" className={`text-sm font-medium ${labelClassName}`}>
        Period:
      </label>
      <select
        id="period-select"
        value={selectedPeriodId || ''}
        onChange={(e) => onPeriodChange(parseInt(e.target.value))}
        className={`block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md ${selectClassName}`}
      >
        {periods.map((period) => (
          <option key={period.id} value={period.id}>
            {formatPeriodLabel(period)}
          </option>
        ))}
      </select>
    </div>
  );
} 