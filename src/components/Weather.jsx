import { useState } from "react";
import SearchBox from "./SearchBox";
import WeatherCard from "./WeatherCard";
import Loader from "./Loader";
import { fetchWeather } from "../services/weatherApi";
import "../styles/Weather.css";

function Weather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (city) => {
    setLoading(true);
    setError("");

    const data = await fetchWeather(city);

    if (data.cod === "404") {
      setError("City not found");
      setWeather(null);
    } else {
      setWeather(data);
    }

    setLoading(false);
  };

  return (
    <div className="weather-container">
      <h1>Weather App</h1>

      <SearchBox onSearch={handleSearch} />

      {loading && <Loader />}
      {error && <p className="error">{error}</p>}
      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}

export default Weather;