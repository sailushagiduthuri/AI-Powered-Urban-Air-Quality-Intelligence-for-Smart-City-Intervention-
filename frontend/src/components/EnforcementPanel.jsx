import { useState, useEffect } from 'react';
import { AlertTriangle, Factory, Construction, MapPin, CheckCircle } from 'lucide-react';

export default function EnforcementPanel() {
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/enforcement')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setRecommendations(data.data);
        }
      });
  }, []);

  const getIcon = (type) => {
    if (type === 'Industrial') return <Factory size={16} />;
    if (type === 'Construction') return <Construction size={16} />;
    return <AlertTriangle size={16} />;
  };

  return (
    <div className="glass-panel">
      <h2 style={{ fontSize: '1.25rem', marginBottom: '20px', color: 'var(--text-primary)' }}>
        Priority Interventions
      </h2>

      {recommendations.map(rec => (
        <div key={rec.id} className="glass-panel enforcement-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
              {getIcon(rec.type)} {rec.type} Breach
            </h3>
            <span style={{ 
              background: rec.severity === 'Critical' ? 'rgba(127, 29, 29, 0.5)' : 'rgba(245, 158, 11, 0.2)',
              color: rec.severity === 'Critical' ? '#fca5a5' : '#fbbf24',
              padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold'
            }}>
              {rec.severity}
            </span>
          </div>

          <div className="enforcement-meta">
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <MapPin size={12} /> {rec.location.lat}, {rec.location.lng}
            </span>
            <span>ID: {rec.id}</span>
          </div>

          <p className="enforcement-desc">{rec.description}</p>
          
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            <strong>Evidence AI:</strong> {rec.evidence}
          </div>

          <div className="enforcement-action">
            <strong>Recommended Action:</strong><br/>
            {rec.action}
          </div>
          
          <button style={{
            marginTop: '12px',
            width: '100%',
            padding: '10px',
            background: 'rgba(59, 130, 246, 0.2)',
            color: 'var(--accent-color)',
            border: '1px solid rgba(59, 130, 246, 0.4)',
            borderRadius: '6px',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '8px',
            fontWeight: '600'
          }}>
            <CheckCircle size={16} /> Dispatch Team
          </button>
        </div>
      ))}
    </div>
  );
}
