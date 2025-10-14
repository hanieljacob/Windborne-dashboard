import React from "react";

export default function Header() {
  return (
    <div className="card" style={{ marginBottom: 16 }}> 
      <div style={{ display: 'flex', justifyContent:'space-between', alignItems:'center', gap:12, flexWrap:'wrap' }}>
        <div>
          <h1>Live Balloon Constellation — last 24 hours</h1>
          <div className="muted">WindBorne snapshots paired with Open-Meteo wind data</div>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <span className="pill">Leaflet</span>
          <span className="pill">React</span>
        </div>
      </div>
    </div>
  );
}
