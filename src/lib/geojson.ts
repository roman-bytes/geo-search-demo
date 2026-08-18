import type { Feature, FeatureCollection, Point } from 'geojson';
import type { Sighting } from '../types';

export type SightingProperties = {
  id: string;
  plate: string;
  vehicleType: string;
  color: string;
  timestamp: number;
  camera: string;
};

export type SightingFeature = Feature<Point, SightingProperties>;

/**
 * Convert sightings into a GeoJSON FeatureCollection. We hand this straight to a
 * clustered MapLibre/Mapbox GL source, which does the heavy lifting of grouping
 * thousands of points into cluster circles on the GPU — far cheaper than
 * rendering thousands of React markers.
 */
export function toFeatureCollection(
  sightings: Sighting[],
): FeatureCollection<Point, SightingProperties> {
  const features: SightingFeature[] = sightings.map((s) => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [s.longitude, s.latitude] },
    properties: {
      id: s.id,
      plate: s.plate,
      vehicleType: s.vehicleType,
      color: s.color,
      timestamp: s.timestamp,
      camera: s.camera,
    },
  }));

  return { type: 'FeatureCollection', features };
}
