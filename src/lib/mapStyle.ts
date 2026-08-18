import type { StyleSpecification } from 'maplibre-gl';

/**
 * Zero-config basemap: OpenStreetMap raster tiles rendered through MapLibre GL.
 * MapLibre GL is API-compatible with Mapbox GL, so the component code here maps
 * directly onto a Mapbox GL setup — see the README for swapping in a Mapbox
 * vector style + token via VITE_MAPBOX_TOKEN.
 */
export const OSM_RASTER_STYLE: StyleSpecification = {
  version: 8,
  sources: {
    osm: {
      type: 'raster',
      tiles: ['https://a.tile.openstreetmap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      attribution: '© OpenStreetMap contributors',
    },
  },
  layers: [
    {
      id: 'osm',
      type: 'raster',
      source: 'osm',
    },
  ],
};

export const MAPBOX_TOKEN: string | undefined = import.meta.env.VITE_MAPBOX_TOKEN;

/** Atlanta — where the synthetic dataset is centered. */
export const INITIAL_VIEW = {
  longitude: -84.388,
  latitude: 33.749,
  zoom: 10.5,
};
