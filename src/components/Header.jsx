import { IoMdSunny } from "react-icons/io";
import "./Header.css";
export default function Header({ unit, onUnitChange }) {
  return (
    <header>
      <div className="icon-h3">
        <IoMdSunny className="sun" />
        <h1>Weather</h1>
      </div>
      <div className="two-btn">
        <button
          type="button"
          className={unit === "C" ? "active" : ""}
          onClick={() => onUnitChange("C")}
        >
          °C
        </button>
        <button
          type="button"
          className={unit === "F" ? "active" : ""}
          onClick={() => onUnitChange("F")}
        >
          °F
        </button>
      </div>
    </header>
  );
}
