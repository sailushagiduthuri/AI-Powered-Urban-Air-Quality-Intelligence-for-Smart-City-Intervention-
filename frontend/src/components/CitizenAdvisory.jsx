import { useState, useEffect } from 'react';
import { Megaphone, Users } from 'lucide-react';

export default function CitizenAdvisory() {
  const [advisories, setAdvisories] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/advisory')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setAdvisories(data.data);
        }
      });
  }, []);

  return (
    <div className="glass-panel">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <Megaphone size={24} color="#f59e0b" />
        <h2 style={{ fontSize: '1.25rem' }}>Automated Health Advisories</h2>
      </div>

      <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '0.9rem', lineHeight: '1.5' }}>
        Hyperlocal alerts ready to be dispatched via SMS, App Push, and Digital Displays based on predictive risk modeling.
      </p>

      {advisories.map((advisory, idx) => (
        <div key={idx} className={`glass-panel advisory-card ${advisory.riskLevel.toLowerCase()}`}>
          <div className="advisory-header">
            <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{advisory.ward}</h3>
            <span style={{ 
              background: advisory.riskLevel === 'Severe' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 158, 11, 0.2)',
              color: advisory.riskLevel === 'Severe' ? '#fca5a5' : '#fbbf24',
              padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold'
            }}>
              {advisory.riskLevel} Risk
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '16px' }}>
            <Users size={14} /> Affected Vulnerable Population: ~{(advisory.populationAffected).toLocaleString()}
          </div>

          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              English Payload
            </div>
            <div className="advisory-msg">
              {advisory.message_en}
            </div>

            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Telugu Payload (Regional)
            </div>
            <div className="advisory-msg local">
              {advisory.message_te}
            </div>
          </div>
          
          <button style={{
            width: '100%',
            padding: '10px',
            background: 'transparent',
            color: 'var(--text-primary)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.9rem',
            transition: 'background 0.2s'
          }}
          onMouseOver={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
          onMouseOut={(e) => e.target.style.background = 'transparent'}
          >
            Simulate Broadcast
          </button>
        </div>
      ))}
    </div>
  );
}
