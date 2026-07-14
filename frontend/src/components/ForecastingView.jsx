import { useState, useEffect } from 'react';
import { TrendingUp, Clock } from 'lucide-react';

export default function ForecastingView() {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/aqi/forecast?hours=72')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setForecast(data.data);
          setLoading(false);
        }
      });
  }, []);

  const getAqiClass = (aqi) => {
    if (aqi <= 100) return 'aqi-good';
    if (aqi <= 200) return 'aqi-moderate';
    if (aqi <= 300) return 'aqi-poor';
    return 'aqi-severe';
  };

  const getAqiLabel = (aqi) => {
    if (aqi <= 100) return 'Good';
    if (aqi <= 200) return 'Moderate';
    if (aqi <= 300) return 'Poor';
    return 'Severe';
  };

  if (loading) {
    return <div className="glass-panel">Loading forecasting data...</div>;
  }

  return (
    <div className="glass-panel">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <TrendingUp size={24} color="var(--accent-color)" />
        <h2 style={{ fontSize: '1.25rem' }}>72-Hour Hyperlocal Forecast</h2>
      </div>
      
      <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '0.9rem', lineHeight: '1.5' }}>
        AI predictions integrating meteorological models, dispersion modeling, and seasonal emission calendars for <strong>Visakhapatnam, AP Central Grid</strong>.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {forecast.map((item, idx) => (
          <div key={idx} className="forecast-card">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '4px' }}>
                <Clock size={14} />
                {new Date(item.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} 
                {item.hourOffset === 0 ? ' (Now)' : ` (+${item.hourOffset}h)`}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>
                Confidence: {item.confidence}%
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{item.predictedAQI}</div>
              <div className={`aqi-badge ${getAqiClass(item.predictedAQI)}`}>
                {getAqiLabel(item.predictedAQI)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
