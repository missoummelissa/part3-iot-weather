const axios = require("axios");

async function fetchWeather() {
  try {
    const url = "https://api.open-meteo.com/v1/forecast?latitude=36.75&longitude=3.06&current=temperature_2m,relative_humidity_2m";

    const response = await axios.get(url);
    const current = response.data.current;

    return {
      temperature: current.temperature_2m,
      humidity: current.relative_humidity_2m,
      timestamp: new Date(current.time)
    };
  } catch (error) {
    console.error("Erreur lors de la récupération de la météo:", error.message);
    throw error;
  }
}

module.exports = fetchWeather;
