import { useCallback, useMemo, useRef, useState } from 'react';
import type { MapRef } from 'react-map-gl/maplibre';

import { generateSightings } from './data/generateSightings';
import { useFilteredSightings } from './hooks/useFilteredSightings';
import { MapView } from './components/MapView';
import { SearchPanel } from './components/SearchPanel';
import { ResultsList } from './components/ResultsList';
import type { Filters, Sighting } from './types';

const EMPTY_FILTERS: Filters = { query: '', types: new Set(), sinceHours: 0 };

export default function App() {
  // Generate the dataset once for the life of the app.
  const sightings = useMemo(() => generateSightings(2500), []);

  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [selected, setSelected] = useState<Sighting | null>(null);
  const mapRef = useRef<MapRef>(null);

  const { filtered, geojson } = useFilteredSightings(sightings, filters);

  // Selecting from either the map or the list flies the map to the point.
  const handleSelect = useCallback((sighting: Sighting) => {
    setSelected(sighting);
    mapRef.current?.flyTo({
      center: [sighting.longitude, sighting.latitude],
      zoom: Math.max(mapRef.current.getZoom(), 14),
      duration: 800,
    });
  }, []);

  const clearSelection = useCallback(() => setSelected(null), []);

  return (
    <div className="app">
      <aside className="sidebar">
        <SearchPanel
          filters={filters}
          onChange={setFilters}
          total={sightings.length}
          shown={filtered.length}
        />
        <ResultsList
          sightings={filtered}
          selectedId={selected?.id ?? null}
          onSelect={handleSelect}
        />
        <footer className="sidebar__footer">
          Synthetic demo data · React + TypeScript + MapLibre GL
        </footer>
      </aside>

      <main className="map-wrap">
        <MapView
          mapRef={mapRef}
          geojson={geojson}
          selected={selected}
          onSelect={handleSelect}
          onClearSelection={clearSelection}
        />
      </main>
    </div>
  );
}
