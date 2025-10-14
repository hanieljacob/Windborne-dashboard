import React, { useEffect, useRef, useState } from 'react';
import L, { CircleMarker, Polyline } from 'leaflet';
import { Balloon, altColor } from '../utils/balloons';

interface Props {
  balloons: Balloon[];
}

export default function MapView({ balloons }: Props) {
  const mapRef = useRef<L.Map | null>(null);
  const mapEl = useRef<HTMLDivElement | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!mapEl.current || mapRef.current) return;
    const map = L.map(mapEl.current, { center: [20, 0], zoom: 2 });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      subdomains: ['a', 'b', 'c']
    }).addTo(map);
    mapRef.current = map;
    setTimeout(() => map.invalidateSize(), 100);

    // Hide spinner once all tiles are loaded
    map.on('load', () => setLoading(false));
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const layers: (Polyline | CircleMarker)[] = [];

    balloons.forEach((b) => {
      const coords = b.traj.map(p => [p.lat, p.lon]) as [number, number][];
      const altAvg = b.traj.reduce((s, p) => s + p.alt, 0) / b.traj.length;

      const poly = L.polyline(coords, { color: altColor(altAvg), weight: 3, opacity: 0.8 }).addTo(map);
      layers.push(poly);

      const newest = b.traj[b.traj.length - 1];
      const marker = L.circleMarker([newest.lat, newest.lon], {
        radius: 6 + Math.min(10, Math.max(0, newest.alt / 3)),
        color: altColor(altAvg),
        fillOpacity: 0.9
      }).addTo(map);

      marker.bindPopup(`
        <strong>Balloon ${b.index}</strong><br/>
        Total points: ${b.traj.length}<br/>
        Avg altitude: ${altAvg.toFixed(1)} km<br/>
        Latest hour: ${newest.hourOffset}<br/>
        Latest coords: ${newest.lat.toFixed(3)}, ${newest.lon.toFixed(3)}<br/>
        Latest altitude: ${newest.alt.toFixed(1)} km
      `);

      layers.push(marker);
    });

    if (balloons.length > 0) {
      const group = L.featureGroup(layers.filter(l => l instanceof CircleMarker) as CircleMarker[]);
      map.fitBounds(group.getBounds().pad(0.2));
      setTimeout(() => map.invalidateSize(), 120);
    }

    return () => {
      layers.forEach(l => map.removeLayer(l));
    };
  }, [balloons]);

  return (
    <div className="card" style={{ flex: 1, position: 'relative' }}>
      {loading && (
        <div
          style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 10, borderRadius: 14
          }}
        >
          <div className="spinner"></div>
        </div>
      )}
      <div id="map" ref={mapEl} style={{ minHeight: 500, borderRadius: 14 }} />
    </div>
  );
}
  