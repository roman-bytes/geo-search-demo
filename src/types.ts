export type VehicleType = 'sedan' | 'suv' | 'truck' | 'van' | 'motorcycle';

export const VEHICLE_TYPES: VehicleType[] = [
  'sedan',
  'suv',
  'truck',
  'van',
  'motorcycle',
];

/**
 * A single "sighting" — one detection of a vehicle at a camera location and time.
 * This mirrors the shape of high-density, point-based location data that a
 * search interface has to plot, cluster, and filter interactively.
 */
export interface Sighting {
  id: string;
  plate: string;
  vehicleType: VehicleType;
  color: string;
  /** Epoch milliseconds. */
  timestamp: number;
  camera: string;
  longitude: number;
  latitude: number;
}

export interface Filters {
  /** Free-text match against plate or id (case-insensitive). */
  query: string;
  /** Active vehicle-type filters. Empty set = show all types. */
  types: Set<VehicleType>;
  /** Only include sightings within the last N hours. 0 = no time filter. */
  sinceHours: number;
}
