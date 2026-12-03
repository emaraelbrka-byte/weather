import "./App.css";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import FiveDayCards from "./components/FiveDayCards";
import ErrorMessage from "./components/ErrorMessage";
import Footer from "./components/Footer";
import { useState } from "react";

function App() {
  const [hasError, setHasError] = useState(false);
  const [evidenceOfCity, setEvidenceOfCity] = useState(null);
  const [unit, setUnit] = useState(() => localStorage.getItem("unit") || "C");

  function changeUnit(newUnit) {
    setUnit(newUnit);
    localStorage.setItem("unit", newUnit);
  }

  async function searchCity(city) {
    if (!city.trim()) return;

    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city.trim())}&count=1`,
      );
      if (!res.ok) throw new Error("Geocoding request failed");
      const geoData = await res.json();

      if (!geoData.results || geoData.results.length === 0) {
        setHasError(true);
        return;
      }

      const res2 = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${geoData.results[0].latitude}&longitude=${geoData.results[0].longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max&timezone=auto&forecast_days=6`,
      );
      if (!res2.ok) throw new Error("Weather request failed");
      const geoData2 = await res2.json();

      setEvidenceOfCity({
        name: geoData.results[0].name,
        country: geoData.results[0].country,
        latitude: geoData.results[0].latitude,
        longitude: geoData.results[0].longitude,
        temperature_2m: geoData2.current.temperature_2m,
        apparent_temperature: geoData2.current.apparent_temperature,
        relative_humidity_2m: geoData2.current.relative_humidity_2m,
        wind_speed_10m: geoData2.current.wind_speed_10m,
        weather_code: geoData2.current.weather_code,
        daily: geoData2.daily,
      });
      setHasError(false);
    } catch (error) {
      console.error(error);
      setHasError(true);
    }
  }

  return (
    <div className="container">
      <Header unit={unit} onUnitChange={changeUnit} />
      <SearchBar onSearch={searchCity} />
      {hasError ? (
        <ErrorMessage />
      ) : (
        evidenceOfCity && (
          <>
            <WeatherCard weather={evidenceOfCity} unit={unit} />
            <FiveDayCards daily={evidenceOfCity.daily} unit={unit} />
          </>
        )
      )}
      <Footer />
    </div>
  );
}

export default App;
