import type { Sighting, VehicleType } from '../types';
import { VEHICLE_TYPES } from '../types';

/** Deterministic PRNG so the dataset is identical on every load (repeatable demos). */
function mulberry32(seed: number): () => number {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const COLORS = ['White', 'Black', 'Silver', 'Gray', 'Blue', 'Red', 'Green'];

// A few hotspots around Atlanta so clusters look realistic (downtown, airport,
// Midtown, Buckhead, Decatur) rather than a uniform scatter.
const HOTSPOTS: Array<{ lng: number; lat: number; weight: number; spread: number }> = [
  { lng: -84.39, lat: 33.755, weight: 0.28, spread: 0.02 }, // Downtown
  { lng: -84.428, lat: 33.64, weight: 0.18, spread: 0.02 }, // Airport
  { lng: -84.385, lat: 33.784, weight: 0.22, spread: 0.018 }, // Midtown
  { lng: -84.38, lat: 33.848, weight: 0.17, spread: 0.02 }, // Buckhead
  { lng: -84.296, lat: 33.774, weight: 0.15, spread: 0.02 }, // Decatur
];

function gaussian(rng: () => number): number {
  // Box-Muller transform for a natural-looking spread around each hotspot.
  const u = 1 - rng();
  const v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function pickHotspot(rng: () => number) {
  const r = rng();
  let acc = 0;
  for (const h of HOTSPOTS) {
    acc += h.weight;
    if (r <= acc) return h;
  }
  return HOTSPOTS[0];
}

function randomPlate(rng: () => number): string {
  const letters = 'ABCDEFGHJKLMNPRSTUVWXYZ';
  let out = '';
  for (let i = 0; i < 3; i++) out += letters[Math.floor(rng() * letters.length)];
  out += ' ';
  for (let i = 0; i < 4; i++) out += Math.floor(rng() * 10);
  return out;
}

/**
 * Generate `count` synthetic sightings clustered around Atlanta over the last 7 days.
 * All data is fabricated and deterministic — no real plates, people, or locations.
 */
export function generateSightings(count = 2500, seed = 1337): Sighting[] {
  const rng = mulberry32(seed);
  const now = Date.now();
  const weekMs = 7 * 24 * 60 * 60 * 1000;
  const sightings: Sighting[] = [];

  for (let i = 0; i < count; i++) {
    const hot = pickHotspot(rng);
    const longitude = hot.lng + gaussian(rng) * hot.spread;
    const latitude = hot.lat + gaussian(rng) * hot.spread * 0.8;
    const vehicleType = VEHICLE_TYPES[Math.floor(rng() * VEHICLE_TYPES.length)] as VehicleType;

    sightings.push({
      id: `SIG-${(i + 1).toString().padStart(5, '0')}`,
      plate: randomPlate(rng),
      vehicleType,
      color: COLORS[Math.floor(rng() * COLORS.length)],
      timestamp: now - Math.floor(rng() * weekMs),
      camera: `CAM-${Math.floor(rng() * 240) + 1}`,
      longitude,
      latitude,
    });
  }

  return sightings;
}
