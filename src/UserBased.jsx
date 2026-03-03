import { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserBased({ setRole }) {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const navigate = useNavigate();

  const getWeather = async () => {
    try {
      if (!city) {
        alert("Please enter a city name");
        return;
      }

      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
      );
      const geoData = await geoRes.json();

      if (!geoData.results) {
        alert("City not found");
        return;
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherData = await weatherRes.json();

      setWeather({
        city: name,
        country: country,
        temp: weatherData.current_weather.temperature,
        wind: weatherData.current_weather.windspeed,
      });

    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  const logout = () => {
    localStorage.removeItem("role");
    setRole(null);
    navigate("/");
  };

  return (
    <div className="vh-100 d-flex justify-content-center align-items-center bg-info bg-gradient">

      <div className="card shadow-lg rounded-4 p-4" style={{ width: "400px" }}>
        
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-bold text-primary mb-0">
            🌤 Weather Dashboard
          </h4>
          <button 
            className="btn btn-outline-danger btn-sm rounded-pill"
            onClick={logout}
          >
            Logout
          </button>
        </div>

        {/* Input */}
        <div className="mb-3">
          <input
            type="text"
            className="form-control form-control-lg rounded-pill"
            placeholder="Enter City Name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>

        {/* Button */}
        <button
          className="btn btn-primary btn-lg w-100 rounded-pill shadow-sm mb-4"
          onClick={getWeather}
        >
          Get Weather
        </button>

        {/* Weather Result */}
        {weather && (
          <div className="card bg-light border-0 shadow-sm rounded-4 p-3 text-center">
            <h5 className="fw-bold">
              {weather.city}, {weather.country}
            </h5>
            <h2 className="text-success fw-bold">
              🌡 {weather.temp}°C
            </h2>
            <p className="text-muted mb-0">
              💨 Wind Speed: {weather.wind} km/h
            </p>
          </div>
        )}

      </div>

    </div>
  );
}

export default UserBased;