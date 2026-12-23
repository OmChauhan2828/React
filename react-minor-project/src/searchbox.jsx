import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';

export default function SearchBox() {
    let[city, setCity] = useState("");
    const API_URL ="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "c280db80a25771404bc9d4602ddaefd9"; // Replace

    let getweather = async (UpdateInfo) => {
       let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
       let data = await response.json();
       console.log(data);
       let result = {
        city: data.name,
        country: data.sys.country,
        temperature: data.main.temp,
        humidity: data.main.humidity,
        sunrise: data.sys.sunrise,
        sunset: data.sys.sunset
      };
        console.log(result);
        UpdateInfo(result);
    };
    
    let handleChange=(e) => {
    setCity(e.target.value);
  };   

    let handleSubmit=(e) => {
    e.preventDefault();
    getweather(city);
    setCity("");
  }


  return (
    <div className="SearchBox">
      <h3>Search for the Weather</h3>
      <form onSubmit={handleSubmit}>
         <TextField id="city" label="City Name" variant="filled" required  value = {city} onChange={handleChange}/>
         <br></br>
         <Button variant="outlined" type="submit">
           Search
         </Button>
      </form>
    </div>
  );
}