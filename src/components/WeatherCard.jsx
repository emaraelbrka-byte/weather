import "./WeatherCard.css";
import { IoMdSunny, IoMdCloudy, IoMdRainy } from "react-icons/io";
import Card from "./Card";
import { formatTemp, formatWind } from "../utils/temperature";

function getDescription(code) {
  if (code === 0) return "Sunny";
  if (code <= 3) return "Cloudy";
  if (code === 45 || code === 48) return "Foggy";
  if (code >= 51 && code <= 67) return "Rainy";
  if (code >= 71 && code <= 77) return "Snowy";
  if (code >= 80 && code <= 82) return "Rainy";
  if (code >= 95) return "Thunderstorm";
  return "Unknown";
}

function getIcon(code) {
  if (code === 0) return <IoMdSunny className="theSun" />;
  if (code <= 48) return <IoMdCloudy className="theSun" />;
  return <IoMdRainy className="theSun" />;
}

function getUvLabel(uv) {
  if (uv <= 2) return "Low";
  if (uv <= 5) return "Moderate";
  if (uv <= 7) return "High";
  if (uv <= 10) return "Very High";
  return "Extreme";
}

export default function WeatherCard({ weather, unit }) {
  const date = new Date(weather.daily.time[0] + "T00:00");
  const weekday = date.toLocaleDateString("en-US", { weekday: "long" });
  const dayMonth = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
  });
  const fullDate = `${weekday}, ${dayMonth}`;

  const rainChance = weather.daily.precipitation_probability_max[0];
  const uv = Math.round(weather.daily.uv_index_max[0]);

  return (
    <main>
      <div>
        <div>
          <h2>
            {weather.name}, {weather.country}
          </h2>
          <p>{fullDate}</p>
        </div>
        <div className="flex">
          {getIcon(weather.weather_code)}
          <div className="column">
            <span>{formatTemp(weather.temperature_2m, unit)}</span>
            <span>
              {getDescription(weather.weather_code)} · Feels like{" "}
              {formatTemp(weather.apparent_temperature, unit)}
            </span>
          </div>
        </div>
      </div>
      <div className="two-card">
        <Card head="Humidity" foot={`${weather.relative_humidity_2m}%`} />
        <Card head="Chance of rain" foot={`${rainChance}%`} />
      </div>
      <div className="two-card">
        <Card head="Wind" foot={formatWind(weather.wind_speed_10m, unit)} />
        <Card head="UV Index" foot={`${uv} (${getUvLabel(uv)})`} />
      </div>
    </main>
  );
}
