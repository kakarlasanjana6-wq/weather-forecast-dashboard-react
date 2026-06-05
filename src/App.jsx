import { useState, useEffect } from "react";
import "./App.css";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";

function App() {
  const API_KEY = "228c8f8c2ff75b7865d37653d623f97d";
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const getWeather = async (cityName) => {
    if (!cityName) return;

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (data.cod === 200) {
        setWeather(data);
        getForecast(cityName);
      } else {
        alert("City not found");
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getForecast = async (cityName) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      const dailyForecast = data.list.filter(
        (_, index) => index % 8 === 0
      );

      setForecast(dailyForecast.slice(0, 5));
    } catch (error) {
      console.error(error);
    }
  };

  const getCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        const weatherResponse = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        );

        const weatherData = await weatherResponse.json();

        setWeather(weatherData);

        const forecastResponse = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        );

        const forecastData = await forecastResponse.json();

        const dailyForecast = forecastData.list.filter(
          (_, index) => index % 8 === 0
        );

        setForecast(dailyForecast.slice(0, 5));
      },
      () => {
        getWeather("Hyderabad");
      }
    );
  };

  useEffect(() => {
    getCurrentLocation();
  }, []);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="header">
        <h1>🌦 Weather Forecast Dashboard</h1>

        <button
          className="dark-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <SearchBar
        city={city}
        setCity={setCity}
        getWeather={getWeather}
        getCurrentLocation={getCurrentLocation}
      />

      <WeatherCard weather={weather} />

      <h2 className="forecast-title">
        5-Day Forecast
      </h2>

      <div className="forecast-container">
        {forecast.map((item, index) => (
          <ForecastCard
            key={index}
            item={item}
          />
        ))}
      </div>
    </div>
  );
}

export default App;