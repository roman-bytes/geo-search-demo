import type { Sighting } from '../types';

type Props = {
  sightings: Sighting[];
  selectedId: string | null;
  onSelect: (sighting: Sighting) => void;
};

// Cap the rendered rows for performance — the map already shows the full set via
// clustering, and a human isn't going to scroll thousands of list items.
const MAX_ROWS = 200;

function timeAgo(ts: number): string {
  const mins = Math.round((Date.now() - ts) / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.round(hrs / 24)}d ago`;
}

export function ResultsList({ sightings, selectedId, onSelect }: Props) {
  const rows = sightings.slice(0, MAX_ROWS);

  if (sightings.length === 0) {
    return <div className="results results--empty">No sightings match your filters.</div>;
  }

  return (
    <div className="results">
      <ul className="results__list">
        {rows.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              className={`result${s.id === selectedId ? ' result--active' : ''}`}
              onClick={() => onSelect(s)}
            >
              <span className="result__plate">{s.plate}</span>
              <span className="result__meta">
                {s.color} {s.vehicleType} · {s.camera}
              </span>
              <span className="result__time">{timeAgo(s.timestamp)}</span>
            </button>
          </li>
        ))}
      </ul>
      {sightings.length > MAX_ROWS && (
        <p className="results__more">
          Showing first {MAX_ROWS.toLocaleString()} of {sightings.length.toLocaleString()} —
          refine filters to narrow.
        </p>
      )}
    </div>
  );
}
