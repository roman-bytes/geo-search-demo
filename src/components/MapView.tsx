import { useCallback } from 'react';
import Map, {
  Source,
  Layer,
  Popup,
  NavigationControl,
  ScaleControl,
  type MapRef,
  type MapLayerMouseEvent,
} from 'react-map-gl/maplibre';
import type { GeoJSONSource } from 'maplibre-gl';
import type { FeatureCollection, Point } from 'geojson';
import 'maplibre-gl/dist/maplibre-gl.css';

import { OSM_RASTER_STYLE, INITIAL_VIEW } from '../lib/mapStyle';
import {
  CLUSTER_SOURCE_ID,
  clusterLayer,
  clusterCountLayer,
  unclusteredPointLayer,
} from '../lib/layers';
import type { SightingProperties } from '../lib/geojson';
import type { Sighting } from '../types';

type Props = {
  mapRef: React.RefObject<MapRef>;
  geojson: FeatureCollection<Point, SightingProperties>;
  selected: Sighting | null;
  onSelect: (sighting: Sighting) => void;
  onClearSelection: () => void;
};

const INTERACTIVE_LAYERS = ['clusters', 'unclustered-point'];

export function MapView({ mapRef, geojson, selected, onSelect, onClearSelection }: Props) {
  const handleClick = useCallback(
    (event: MapLayerMouseEvent) => {
      const feature = event.features?.[0];
      if (!feature) {
        onClearSelection();
        return;
      }

      // Cluster clicked: ask the source how far to zoom to break it open.
      if (feature.properties && 'cluster_id' in feature.properties) {
        const clusterId = feature.properties.cluster_id as number;
        const source = mapRef.current?.getSource(CLUSTER_SOURCE_ID) as
          | GeoJSONSource
          | undefined;
        if (!source) return;
        source.getClusterExpansionZoom(clusterId, (err, zoom) => {
          if (err || zoom == null) return;
          const [lng, lat] = (feature.geometry as Point).coordinates;
          mapRef.current?.easeTo({ center: [lng, lat], zoom, duration: 500 });
        });
        return;
      }

      // Individual sighting clicked: surface it as the selection.
      const p = feature.properties as SightingProperties;
      const [longitude, latitude] = (feature.geometry as Point).coordinates;
      onSelect({
        id: p.id,
        plate: p.plate,
        vehicleType: p.vehicleType as Sighting['vehicleType'],
        color: p.color,
        timestamp: p.timestamp,
        camera: p.camera,
        longitude,
        latitude,
      });
    },
    [mapRef, onSelect, onClearSelection],
  );

  return (
    <Map
      ref={mapRef}
      initialViewState={INITIAL_VIEW}
      mapStyle={OSM_RASTER_STYLE}
      interactiveLayerIds={INTERACTIVE_LAYERS}
      onClick={handleClick}
      cursor="auto"
      reuseMaps
    >
      <NavigationControl position="top-right" showCompass={false} />
      <ScaleControl position="bottom-right" />

      <Source
        id={CLUSTER_SOURCE_ID}
        type="geojson"
        data={geojson}
        cluster
        clusterMaxZoom={14}
        clusterRadius={50}
      >
        <Layer {...clusterLayer} />
        <Layer {...clusterCountLayer} />
        <Layer {...unclusteredPointLayer} />
      </Source>

      {selected && (
        <Popup
          longitude={selected.longitude}
          latitude={selected.latitude}
          anchor="bottom"
          offset={12}
          closeOnClick={false}
          onClose={onClearSelection}
        >
          <div className="popup">
            <div className="popup__plate">{selected.plate}</div>
            <dl className="popup__grid">
              <dt>ID</dt>
              <dd>{selected.id}</dd>
              <dt>Vehicle</dt>
              <dd>
                {selected.color} {selected.vehicleType}
              </dd>
              <dt>Camera</dt>
              <dd>{selected.camera}</dd>
              <dt>Seen</dt>
              <dd>{new Date(selected.timestamp).toLocaleString()}</dd>
            </dl>
          </div>
        </Popup>
      )}
    </Map>
  );
}
