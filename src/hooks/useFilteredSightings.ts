import { useMemo } from 'react';
import type { Filters, Sighting } from '../types';
import { toFeatureCollection } from '../lib/geojson';

/**
 * Apply the active filters to the full sighting set once per change, memoized so
 * typing in the search box doesn't re-scan the dataset on every render. Returns
 * both the filtered array (for the results list) and a GeoJSON FeatureCollection
 * (for the clustered map source).
 */
export function useFilteredSightings(sightings: Sighting[], filters: Filters) {
  return useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const cutoff =
      filters.sinceHours > 0 ? Date.now() - filters.sinceHours * 60 * 60 * 1000 : 0;
    const hasTypeFilter = filters.types.size > 0;

    const filtered = sightings.filter((s) => {
      if (hasTypeFilter && !filters.types.has(s.vehicleType)) return false;
      if (cutoff && s.timestamp < cutoff) return false;
      if (q && !s.plate.toLowerCase().includes(q) && !s.id.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });

    return { filtered, geojson: toFeatureCollection(filtered) };
  }, [sightings, filters]);
}
