import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';

export default function SearchBox({ updateInfo }) {
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "c280db80a25771404bc9d4602ddaefd9";

  const getWeather = async () => {
    const response = await fetch(
      `${API_URL}?q=${encodeURIComponent(city.trim())}&appid=${API_KEY}&units=metric`
    );
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to get weather for that city.");
    }

    return {
      city: data.name,
      country: data.sys.country,
      temperature: data.main.temp,
      humidity: data.main.humidity,
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset
    };
  };

  const handleChange = (e) => {
    setCity(e.target.value);
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setError("");
    setLoading(true);

    try {
      const info = await getWeather();
      updateInfo(info);
      setCity("");
    } catch (requestError) {
      setError(requestError.message || "Unable to get weather. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="SearchBox">
      <h3>Search for the Weather</h3>
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="filled"
          required
          value={city}
          onChange={handleChange}
        />
        <br />
        <Button variant="outlined" type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </Button>
        {error && <p role="alert">{error}</p>}
      </form>
    </div>
  );
}