import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const center = [17.6868, 83.2185]; // Visakhapatnam, AP Center

export default function MapDashboard() {
  const [aqiData, setAqiData] = useState([]);
  const [attribution, setAttribution] = useState(null);

  useEffect(() => {
    // Fetch AQI Grid
    fetch('http://localhost:5000/api/aqi/current')
      .then(res => res.json())
      .then(data => {
        if (data.success) setAqiData(data.data);
      });

    // Fetch Source Attribution for global view
    fetch('http://localhost:5000/api/attribution')
      .then(res => res.json())
      .then(data => {
        if (data.success) setAttribution(data.data);
      });
  }, []);

  const getAqiColor = (aqi) => {
    if (aqi <= 100) return '#10b981'; // Good/Satisfactory
    if (aqi <= 200) return '#f59e0b'; // Moderate
    if (aqi <= 300) return '#ef4444'; // Poor
    return '#7f1d1d'; // Severe
  };

  return (
    <>
      <MapContainer 
        center={center} 
        zoom={11} 
        style={{ height: '100%', width: '100%', background: '#0f172a' }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        
        {aqiData.map((node, i) => (
          <CircleMarker
            key={i}
            center={[node.lat, node.lng]}
            radius={20}
            pathOptions={{ 
              color: getAqiColor(node.aqi), 
              fillColor: getAqiColor(node.aqi),
              fillOpacity: 0.4,
              weight: 1
            }}
          >
            <Tooltip>
              <div style={{ color: '#000', padding: '4px' }}>
                <strong>{node.zoneName}</strong><br/>
                AQI: {node.aqi}
              </div>
            </Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>

      {/* Floating Panel for Source Attribution */}
      {attribution && (
        <div className="glass-panel" style={{ 
          position: 'absolute', 
          bottom: '24px', 
          left: '374px', // Width of sidebar (350) + padding
          width: '320px',
          zIndex: 1000 
        }}>
          <h3 style={{ marginBottom: '12px', fontSize: '1.1rem' }}>Citywide Attribution</h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {Object.entries(attribution.overall).map(([source, percentage]) => (
              <li key={source} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>{source}</span>
                <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{percentage}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
