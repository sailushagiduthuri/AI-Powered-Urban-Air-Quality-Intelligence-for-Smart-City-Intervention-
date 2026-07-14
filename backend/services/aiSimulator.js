// Simulated AI layer for Forecasting and Source Attribution

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Simulates a predictive model running atmospheric dispersion + meteorology
function generateForecast(hours) {
    const forecast = [];
    let currentBaseAqi = 150; // Starting baseline
    
    // Generate data points for every 6 hours
    for (let i = 0; i <= hours; i += 6) {
        // Add some diurnal variation (worse at night/early morning)
        const diurnalShift = (i % 24 < 12) ? -20 : 40; 
        currentBaseAqi += getRandomInt(-15, 25) + diurnalShift;
        
        if (currentBaseAqi < 0) currentBaseAqi = 50;
        
        forecast.push({
            hourOffset: i,
            time: new Date(Date.now() + i * 60 * 60 * 1000).toISOString(),
            predictedAQI: Math.max(50, Math.min(500, currentBaseAqi)), // Clamp between 50 and 500
            confidence: getRandomInt(75, 95) // Percentage
        });
    }
    return forecast;
}

// Simulates a multi-modal AI agent attributing pollution sources
function getSourceAttribution() {
    return {
        overall: {
            'Vehicular Emissions': 35,
            'Road Dust & Construction': 28,
            'Industrial': 22,
            'Waste Burning': 10,
            'Other/Background': 5
        },
        hotspots: [
            {
                lat: 17.75,
                lng: 83.28,
                dominantSource: 'Vehicular Emissions',
                confidenceScore: 0.92,
                reasoning: 'High correlation with traffic congestion API and localized NO2 spikes.'
            },
            {
                lat: 17.62,
                lng: 83.11,
                dominantSource: 'Industrial',
                confidenceScore: 0.88,
                reasoning: 'Thermal anomalies detected by MODIS aligned with permitted industrial zones.'
            }
        ]
    };
}

module.exports = {
    generateForecast,
    getSourceAttribution
};
