import { useState } from "react";
import "../styles/Search.css";

function SearchBox({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSubmit = () => {
    if (city.trim() !== "") {
      onSearch(city);
      setCity("");
    }
  };

  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Enter city, state, village, country..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={handleSubmit}>Search</button>
    </div>
  );
}

export default SearchBox;