// Open-Meteo API Service for Real-Time Data

export const fetchAqiData = async (city) => {
  try {
    // Step 1: Geocoding - Convert city name to Lat/Long
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    const geoRes = await fetch(geoUrl);
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      return { status: "error", message: "City not found" };
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // Step 2: Air Quality - Fetch AQI for the coordinates
    // We request US AQI, PM2.5, PM10, Nitrogen Dioxide, Ozone
    const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=us_aqi,pm10,pm2_5,nitrogen_dioxide,ozone&timezone=auto`;
    const aqiRes = await fetch(aqiUrl);
    const aqiData = await aqiRes.json();

    if (!aqiData.current) {
      return { status: "error", message: "AQI data unavailable for this location" };
    }

    const current = aqiData.current;

    // Determine dominant pollutant (simplified logic based on max value normalized concept, 
    // or just picking the available metrics for display)
    // For this app, we'll just return the US AQI and a "main" pollutant context if possible
    // or we can pass all pollutants to the card.

    // Let's identify the likely dominant one or just pass PM2.5 as default reference if high
    let dominant = "pm25";
    if (current.pm10 > current.pm2_5) dominant = "pm10";

    return {
      status: "ok",
      data: {
        aqi: current.us_aqi,
        city: `${name}, ${country || ''}`,
        dominentpol: dominant, // api doesn't explicitly return "dominant", so we infer or simplify
        details: {
          pm25: current.pm2_5,
          pm10: current.pm10,
          no2: current.nitrogen_dioxide,
          o3: current.ozone
        }
      }
    };

  } catch (error) {
    console.error("API Error:", error);
    return { status: "error", message: "Failed to fetch data" };
  }
};

export const getAqiLevel = (aqi) => {
  if (aqi <= 50) return { label: "Good", color: "var(--aqi-good)", description: "Air quality is satisfactory." };
  if (aqi <= 100) return { label: "Moderate", color: "var(--aqi-moderate)", description: "Air quality is acceptable." };
  if (aqi <= 150) return { label: "Unhealthy for Sensitive Groups", color: "var(--aqi-unhealthy-sensitive)", description: "Members of sensitive groups may experience health effects." };
  if (aqi <= 200) return { label: "Unhealthy", color: "var(--aqi-unhealthy)", description: "Everyone may begin to experience health effects." };
  if (aqi <= 300) return { label: "Very Unhealthy", color: "var(--aqi-very-unhealthy)", description: "Health warnings of emergency conditions." };
  return { label: "Hazardous", color: "var(--aqi-hazardous)", description: "Health alert: everyone may experience more serious health effects." };
};

