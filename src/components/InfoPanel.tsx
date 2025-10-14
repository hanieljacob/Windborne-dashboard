import React from "react";

export default function InfoPanel() {
  return (
    <div className="card" style={{ flex: 1 }}>
      <h3>APIs</h3>
      <div style={{ display:'flex', gap:16, flexWrap:'wrap' }}>
        <div className="api" style={{ flex:1, minWidth:220 }}>
          <h2>WindBorne JSON</h2>
          <p className="muted">Hourly snapshots 00..23.json provide [lat, lon, alt] arrays per balloon index.</p>
        </div>
        <div className="api violet" style={{ flex:1, minWidth:220 }}>
          <h2>Open-Meteo</h2>
          <p className="muted">Current wind speed and direction fetched for newest balloon coordinates.</p>
        </div>
      </div>

      <h3 style={{ marginTop:16 }}>How it works</h3>
      <ol className="muted" style={{ paddingLeft: 18 }}>
        <li>Fetch 24 hourly balloon snapshots from WindBorne’s API.</li>
        <li>Reconstruct each balloon’s flight path from lat, long and altitude.</li>
        <li>Render colored trails and position markers with Leaflet.</li>
        <li>Display popups with flight stats like average altitude and coordinates.</li>
      </ol>

      <p className="muted" style={{ marginTop: 10 }}>
        <strong>Use cases:</strong> Analyze global wind and altitude patterns, model balloon drift for forecasting,
        and support environmental or policy research through clear, data-driven visualization.
      </p>

      <p className="muted" style={{ marginTop: 10 }}>
        Click on a balloon to view its latest wind and drift info. Trails connect historical positions (newest → oldest). 
      </p>  
    </div>
  );
}
