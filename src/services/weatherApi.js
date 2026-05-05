
const API_KEY = "33021c684d5bb52d7f6ca17cde388a50";

export const fetchWeather = async (location) => {
  try {
    // Step 1: Get latitude & longitude from location name
    const geoResponse = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${location}&limit=1&appid=${API_KEY}`
    );

    const geoData = await geoResponse.json();

    if (!geoData.length) {
      return { cod: "404", message: "Location not found" };
    }

    const { lat, lon } = geoData[0];

    // Step 2: Get weather using lat & lon
    const weatherResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );

    const weatherData = await weatherResponse.json();

    return weatherData;
  } catch (error) {
    return { cod: "500", message: "Something went wrong" };
  }
};




