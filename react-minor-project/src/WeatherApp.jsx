import InfoBox from "./InfoBox";
import SearchBox from "./searchbox";
import { useState } from "react";

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "London",
        country: "UK",
        temperature: 19.24,
        humidity: 78,
        sunrise: 1687000000,
        sunset: 1687050000
    });
 
    let UpdateInfo=(result) => {
        setWeatherInfo(result);
    }

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h2>Weather App by Delta</h2>
            <SearchBox updateInfo={UpdateInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    );
}