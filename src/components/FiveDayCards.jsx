import DayCard from "./DayCard";
import "./FiveDayCards.css";
import { IoMdSunny, IoMdCloudy, IoMdRainy } from "react-icons/io";
import { formatTemp } from "../utils/temperature";

function getDayIcon(code) {
  if (code === 0) return <IoMdSunny className="day-icon sunny" />;
  if (code <= 48) return <IoMdCloudy className="day-icon cloudy" />;
  return <IoMdRainy className="day-icon rainy" />;
}

export default function FiveDayCards({ daily, unit }) {
  const days = [1, 2, 3, 4, 5];

  return (
    <div>
      <h3>Next 5 days</h3>
      <div className="five-cards">
        {days.map((i) => {
          const dayName = new Date(daily.time[i] + "T00:00").toLocaleDateString(
            "en-US",
            {
              weekday: "short",
            },
          );

          return (
            <DayCard
              key={daily.time[i]}
              day={dayName}
              icon={getDayIcon(daily.weather_code[i])}
              max={formatTemp(daily.temperature_2m_max[i], unit)}
              min={formatTemp(daily.temperature_2m_min[i], unit)}
            />
          );
        })}
      </div>
    </div>
  );
}
