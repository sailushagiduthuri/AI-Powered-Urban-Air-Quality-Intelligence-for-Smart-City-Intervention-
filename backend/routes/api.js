const express = require('express');
const router = express.Router();
const mockDataGenerator = require('../services/mockDataGenerator');
const aiSimulator = require('../services/aiSimulator');

// GET /api/aqi/current - Get current AQI for the city grid
router.get('/aqi/current', (req, res) => {
  const data = mockDataGenerator.getCurrentAQIGrid();
  res.json({ success: true, data });
});

// GET /api/aqi/forecast - Get 24-72 hour forecast
router.get('/aqi/forecast', (req, res) => {
  const { hours = 24 } = req.query;
  const forecast = aiSimulator.generateForecast(parseInt(hours));
  res.json({ success: true, data: forecast });
});

// GET /api/attribution - Get pollution source attribution
router.get('/attribution', (req, res) => {
  const attribution = aiSimulator.getSourceAttribution();
  res.json({ success: true, data: attribution });
});

// GET /api/enforcement - Get prioritized enforcement recommendations
router.get('/enforcement', (req, res) => {
  const recommendations = mockDataGenerator.getEnforcementRecommendations();
  res.json({ success: true, data: recommendations });
});

// GET /api/advisory - Get citizen health risk alerts
router.get('/advisory', (req, res) => {
  const alerts = mockDataGenerator.getCitizenAdvisories();
  res.json({ success: true, data: alerts });
});

module.exports = router;
