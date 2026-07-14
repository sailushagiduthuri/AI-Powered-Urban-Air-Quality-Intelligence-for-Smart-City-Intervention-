# AeroGuard AI - Urban Air Quality Intelligence Platform

## 🌍 Overview
India's air quality crisis is a national urban issue. Despite having over 900 Continuous Ambient Air Quality Monitoring Stations (CAAQMS), cities lack the actionable intelligence to enforce interventions. **AeroGuard AI** bridges this gap. 

This platform moves city administration from *reactive monitoring* (just looking at AQI numbers) to **proactive, evidence-based intervention**. It fuses simulated monitoring station data, satellite imagery, mobility feeds, and meteorological forecasts to give city administrators the tools to reduce pollution at the source.

---

## 🚀 Key Features

### 1. Geospatial Pollution Source Attribution Engine
- **What it does:** Visualizes real-time AQI across city grids (simulated over Visakhapatnam, Andhra Pradesh).
- **AI Intelligence:** Instead of just reporting high AQI, the multi-modal AI agent analyzes spatial-temporal patterns to attribute pollution to specific sources (e.g., Vehicular Emissions, Industrial Stacks, Construction Dust) with statistical confidence scores.

### 2. Hyperlocal Predictive AQI Forecasting Agent
- **What it does:** Provides a 24-72 hour AQI forecast at a hyperlocal grid resolution.
- **AI Intelligence:** Integrates simulated meteorological forecasts and atmospheric dispersion modeling to predict future pollution spikes. This enables cities to schedule interventions (like halting construction) *before* the air quality deteriorates.

### 3. Enforcement Intelligence & Prioritisation Agent
- **What it does:** Generates prioritized, evidence-backed enforcement action recommendations for municipal authorities.
- **AI Intelligence:** Correlates pollution hotspots with registered emission sources. For example, it detects a thermal anomaly via satellite and correlates it with a local PM2.5 sensor spike to recommend immediate dispatch of an inspection team to a specific factory.

### 4. Citizen Health Risk Advisory System
- **What it does:** An automated communication platform for vulnerable populations.
- **AI Intelligence:** Maps population vulnerability against forecast AQI and generates personalized, ward-level health risk alerts. It outputs payloads in both English and Regional languages (e.g., Telugu) ready for SMS/IVR distribution.

---

## 🛠️ Technology Stack

- **Frontend:** React.js, Vite
- **Styling:** Vanilla CSS (Modern Glassmorphism & Dark Mode UI)
- **Mapping:** React-Leaflet, OpenStreetMap/CARTO
- **Icons:** Lucide-React
- **Backend:** Node.js, Express.js
- **Data/AI Layer:** Simulated heuristic AI models generating temporal and geospatial data for prototyping purposes.

---

## 🏗️ Architecture

1. **Client Layer (React):** A sleek, dark-themed dashboard acting as the City Command Center. 
2. **API Layer (Express):** Exposes endpoints for `/api/aqi/current`, `/api/aqi/forecast`, `/api/attribution`, `/api/enforcement`, and `/api/advisory`.
3. **Intelligence Services (Node.js):** 
   - `mockDataGenerator.js`: Simulates physical IoT sensors, traffic APIs, and citizen reports.
   - `aiSimulator.js`: Simulates the heavy ML computation (dispersion modeling, source attribution) required to provide actionable insights.

---

## 💻 How to Run Locally

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine.

### Installation & Execution

1. Navigate to the project root directory:
   ```bash
   cd smartcitiesproject
   ```

2. (If not already installed) Install all root, frontend, and backend dependencies:
   ```bash
   npm install
   cd frontend && npm install
   cd ../backend && npm install
   cd ..
   ```

3. Start the application using the concurrent development script:
   ```bash
   npm run dev
   ```

4. **Access the Platform:**
   - Frontend UI: [http://localhost:5173](http://localhost:5173)
   - Backend API: [http://localhost:5000](http://localhost:5000)

---

## 🏆 Hackathon Evaluation Focus
This prototype was designed specifically to target:
- **Innovation (25%):** Moving beyond basic dashboards to automated enforcement intelligence.
- **Business Impact (25%):** Demonstrating a reduction in response time from pollution signal to city intervention.
- **User Experience (15%):** A premium, responsive, and intuitive command center interface.
