import "./SearchBar.css";
import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="searchCity">Search for a city</label>
      <div className="btn-search">
        <input
          type="text"
          name="city"
          id="searchCity"
          placeholder="e.g. Alexandria"
          value={city}
          onChange={(event) => {
            const { value } = event.target;
            setCity(value);
          }}
        />
        <button
          onClick={() => {
            onSearch(city);
          }}
          className="btn"
        >
          Search
        </button>
      </div>
      <div className="con-Recent">
        <div>Recent:</div>
        <button type="button" onClick={() => onSearch("Alexandria")}>
          Alexandria
        </button>
        <button type="button" onClick={() => onSearch("Cairo")}>
          Cairo
        </button>
        <button type="button" onClick={() => onSearch("London")}>
          London
        </button>
      </div>
    </form>
  );
}
