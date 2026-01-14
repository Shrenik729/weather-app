import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (city) => {
    if (!city) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=YOUR_REAL_KEY_HERE`
      );

      const data = await response.json();

      if (response.status !== 200) {
        throw new Error(data.message || "Something went wrong");
      }

      setWeather(data);
    } catch (err) {
      setError("Unable to fetch weather. Please check city name or API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>🌦️ Weather Dashboard</h1>
      <p className="subtitle">Check live weather by city</p>

      <SearchBar fetchWeather={fetchWeather} />

      {loading && <p className="info">Loading...</p>}

      {error && <p className="error">{error}</p>}

      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}

export default App;
