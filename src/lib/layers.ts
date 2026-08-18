import type { LayerProps } from 'react-map-gl/maplibre';

export const CLUSTER_SOURCE_ID = 'sightings';

/** Cluster bubbles — color and size step up with the number of points inside. */
export const clusterLayer: LayerProps = {
  id: 'clusters',
  type: 'circle',
  source: CLUSTER_SOURCE_ID,
  filter: ['has', 'point_count'],
  paint: {
    'circle-color': [
      'step',
      ['get', 'point_count'],
      '#38bdf8', // < 25
      25,
      '#818cf8', // 25–99
      100,
      '#a78bfa', // 100+
    ],
    'circle-radius': ['step', ['get', 'point_count'], 15, 25, 20, 100, 28],
    'circle-opacity': 0.85,
    'circle-stroke-width': 1.5,
    'circle-stroke-color': 'rgba(255,255,255,0.6)',
  },
};

/** The count label drawn on top of each cluster. */
export const clusterCountLayer: LayerProps = {
  id: 'cluster-count',
  type: 'symbol',
  source: CLUSTER_SOURCE_ID,
  filter: ['has', 'point_count'],
  layout: {
    'text-field': ['get', 'point_count_abbreviated'],
    'text-size': 12,
  },
  paint: {
    'text-color': '#0b1120',
  },
};

/** Individual (unclustered) sightings. */
export const unclusteredPointLayer: LayerProps = {
  id: 'unclustered-point',
  type: 'circle',
  source: CLUSTER_SOURCE_ID,
  filter: ['!', ['has', 'point_count']],
  paint: {
    'circle-color': '#f472b6',
    'circle-radius': 6,
    'circle-stroke-width': 1.5,
    'circle-stroke-color': '#ffffff',
  },
};
