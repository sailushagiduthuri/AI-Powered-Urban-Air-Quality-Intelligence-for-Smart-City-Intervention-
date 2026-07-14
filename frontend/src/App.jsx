import { useState } from 'react';
import { Activity, Map, ShieldAlert, Radio } from 'lucide-react';
import MapDashboard from './components/MapDashboard';
import ForecastingView from './components/ForecastingView';
import EnforcementPanel from './components/EnforcementPanel';
import CitizenAdvisory from './components/CitizenAdvisory';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('map');

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>AeroGuard AI</h1>
          <p>Urban Air Quality Intelligence</p>
        </div>

        <nav className="nav-menu">
          <button 
            className={`nav-btn ${activeTab === 'map' ? 'active' : ''}`}
            onClick={() => setActiveTab('map')}
          >
            <Map size={20} />
            Real-Time Attribution
          </button>
          
          <button 
            className={`nav-btn ${activeTab === 'forecast' ? 'active' : ''}`}
            onClick={() => setActiveTab('forecast')}
          >
            <Activity size={20} />
            Predictive Forecast
          </button>
          
          <button 
            className={`nav-btn ${activeTab === 'enforce' ? 'active' : ''}`}
            onClick={() => setActiveTab('enforce')}
          >
            <ShieldAlert size={20} />
            Enforcement Intel
          </button>
          
          <button 
            className={`nav-btn ${activeTab === 'advisory' ? 'active' : ''}`}
            onClick={() => setActiveTab('advisory')}
          >
            <Radio size={20} />
            Citizen Advisory
          </button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        {/* Map is always rendered in background for smooth transitions */}
        <div className="map-container">
           <MapDashboard />
        </div>
        
        {/* Overlays based on active tab */}
        {activeTab === 'forecast' && (
          <div className="overlay-panel">
            <ForecastingView />
          </div>
        )}

        {activeTab === 'enforce' && (
          <div className="overlay-panel">
            <EnforcementPanel />
          </div>
        )}

        {activeTab === 'advisory' && (
          <div className="overlay-panel">
            <CitizenAdvisory />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
