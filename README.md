# Geo Search Demo

A small **React + TypeScript** demo of a **map-based search interface** over
high-density, point-based location data: thousands of "sightings" clustered on a
map, with a live search/filter panel and popups — the kind of geospatial,
data-heavy frontend a search product is built around.

It renders with **MapLibre GL** (which is API-compatible with **Mapbox GL**), so
the component code maps directly onto a Mapbox GL setup. It runs with **zero
configuration and no API token** — OpenStreetMap raster tiles by default.

> All data is **synthetic and deterministic** — generated in the browser from a
> seeded PRNG. No real plates, people, cameras, or locations are used.

## What it demonstrates

- **Clustered rendering of ~2,500 points** using a GL GeoJSON source with
  `cluster: true` — the GPU groups points into cluster bubbles instead of
  mounting thousands of React markers. Click a cluster to zoom in and expand it.
- **Live filtering** by plate/ID text, vehicle type, and time window — the map
  source and the results list update together, memoized so typing doesn't
  re-scan the dataset each keystroke (`useFilteredSightings`).
- **Two-way selection** — click a point on the map or a row in the list; the
  other side highlights and the map flies to it.
- **Performance-minded structure** — clustering over marker spam, memoized
  derived data, a capped results list, and relative asset paths for static
  hosting.
- **TypeScript throughout**, including typed GeoJSON feature properties and
  typed GL layer specs.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

Build / typecheck:

```bash
npm run build      # tsc --noEmit && vite build
npm run typecheck
```

## Architecture

```
src/
  data/generateSightings.ts   # seeded synthetic dataset (Atlanta hotspots)
  lib/
    geojson.ts                # Sighting[] -> typed GeoJSON FeatureCollection
    layers.ts                 # cluster / count / unclustered GL layer specs
    mapStyle.ts               # OSM raster style + initial view + token read
  hooks/useFilteredSightings.ts  # memoized filtering -> { filtered, geojson }
  components/
    MapView.tsx               # MapLibre map, clustered source, click + popup
    SearchPanel.tsx           # text / type / time-window controls
    ResultsList.tsx           # filtered results, two-way selection
  App.tsx                     # state, wiring, flyTo on select
```

## Swapping in Mapbox

The map is deliberately thin so switching to Mapbox GL is a small change:

1. `npm install mapbox-gl` and import from `react-map-gl/mapbox` instead of
   `react-map-gl/maplibre` in `MapView.tsx`.
2. Set `VITE_MAPBOX_TOKEN` in a `.env` file (see `.env.example`) and pass it as
   the `Map` component's `mapboxAccessToken`.
3. Replace `OSM_RASTER_STYLE` with a Mapbox style URL
   (e.g. `mapbox://styles/mapbox/dark-v11`).

The clustering, filtering, and selection logic are unchanged — that's the point:
the same patterns carry across both renderers.

## Tech

React 18 · TypeScript · Vite · react-map-gl · MapLibre GL
