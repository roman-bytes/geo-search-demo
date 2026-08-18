import type { Filters, VehicleType } from '../types';
import { VEHICLE_TYPES } from '../types';

type Props = {
  filters: Filters;
  onChange: (next: Filters) => void;
  total: number;
  shown: number;
};

const TIME_WINDOWS: Array<{ label: string; hours: number }> = [
  { label: 'All time', hours: 0 },
  { label: 'Last 24h', hours: 24 },
  { label: 'Last 3 days', hours: 72 },
  { label: 'Last 7 days', hours: 168 },
];

export function SearchPanel({ filters, onChange, total, shown }: Props) {
  const toggleType = (type: VehicleType) => {
    const next = new Set(filters.types);
    if (next.has(type)) next.delete(type);
    else next.add(type);
    onChange({ ...filters, types: next });
  };

  const reset = () =>
    onChange({ query: '', types: new Set(), sinceHours: 0 });

  return (
    <div className="panel">
      <header className="panel__header">
        <h1>Geo Search</h1>
        <p className="panel__subtitle">
          {shown.toLocaleString()} of {total.toLocaleString()} sightings
        </p>
      </header>

      <label className="field">
        <span className="field__label">Plate or ID</span>
        <input
          type="search"
          inputMode="search"
          placeholder="e.g. ABC 1234 or SIG-00042"
          value={filters.query}
          onChange={(e) => onChange({ ...filters, query: e.target.value })}
          autoComplete="off"
        />
      </label>

      <fieldset className="field">
        <legend className="field__label">Vehicle type</legend>
        <div className="chips">
          {VEHICLE_TYPES.map((type) => {
            const active = filters.types.has(type);
            return (
              <button
                key={type}
                type="button"
                className={`chip${active ? ' chip--active' : ''}`}
                aria-pressed={active}
                onClick={() => toggleType(type)}
              >
                {type}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label className="field">
        <span className="field__label">Time window</span>
        <select
          value={filters.sinceHours}
          onChange={(e) =>
            onChange({ ...filters, sinceHours: Number(e.target.value) })
          }
        >
          {TIME_WINDOWS.map((w) => (
            <option key={w.hours} value={w.hours}>
              {w.label}
            </option>
          ))}
        </select>
      </label>

      <button type="button" className="reset" onClick={reset}>
        Reset filters
      </button>
    </div>
  );
}
