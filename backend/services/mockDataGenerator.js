// Services for mock data generation

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Generate a grid of AQI values (simulating a city map for Visakhapatnam, AP)
function getCurrentAQIGrid() {
  const grid = [];
  // Simulate a grid focused tightly on the urban landmass of Vizag (avoiding the sea)
  for (let lat = 17.65; lat <= 17.85; lat += 0.05) {
    for (let lng = 83.10; lng <= 83.25; lng += 0.05) {
      grid.push({
        lat: parseFloat(lat.toFixed(2)),
        lng: parseFloat(lng.toFixed(2)),
        aqi: getRandomInt(50, 450), // Range from Good to Severe
        zoneName: `Zone ${lat.toFixed(1)}-${lng.toFixed(1)}`
      });
    }
  }
  return grid;
}

// Generate enforcement recommendations based on high AQI simulations
function getEnforcementRecommendations() {
  const recommendations = [
    {
      id: 'enf-001',
      type: 'Industrial',
      location: { lat: 17.7, lng: 83.2 },
      severity: 'Critical',
      description: 'Stack emissions exceeding permitted levels by 400% at Factory Unit B.',
      evidence: 'Satellite thermal anomaly detected + CAAQMS Station 4 spike.',
      action: 'Dispatch inspection team immediately. Issue show-cause notice.'
    },
    {
      id: 'enf-002',
      type: 'Construction',
      location: { lat: 17.8, lng: 83.1 },
      severity: 'High',
      description: 'Uncovered construction material and heavy dust dispersion detected.',
      evidence: 'Drone surveillance feed and local PM10 sensor correlation.',
      action: 'Impose spot fine. Halt construction until dust control measures are implemented.'
    },
    {
      id: 'enf-003',
      type: 'Waste Burning',
      location: { lat: 17.6, lng: 83.3 },
      severity: 'Medium',
      description: 'Open waste burning reported in vacant plot.',
      evidence: 'Citizen report + Localized PM2.5 spike.',
      action: 'Deploy municipal solid waste team for clearance and penalize land owner.'
    }
  ];
  return recommendations;
}

function getCitizenAdvisories() {
  return [
    {
      ward: 'Ward 153',
      riskLevel: 'Severe',
      populationAffected: 24000,
      message_en: 'Severe air pollution detected. Please stay indoors. Keep windows closed.',
      message_te: 'తీవ్ర వాయు కాలుష్యం కనుగొనబడింది. దయచేసి ఇంట్లోనే ఉండండి. కిటికీలు మూసి ఉంచండి.' // Telugu
    },
    {
      ward: 'Ward 84',
      riskLevel: 'Poor',
      populationAffected: 18000,
      message_en: 'Poor air quality. Vulnerable groups should limit outdoor exertion.',
      message_te: 'గాలి నాణ్యత తక్కువగా ఉంది. దుర్బల వర్గాలు బహిరంగ వ్యాయామాలను పరిమితం చేయాలి.' // Telugu
    }
  ];
}

module.exports = {
  getCurrentAQIGrid,
  getEnforcementRecommendations,
  getCitizenAdvisories
};
