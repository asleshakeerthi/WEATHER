// import React, { useState } from "react";
// import "./App.css";

// function App() {
//   const [weather, setWeather] = useState(null);
//   const [input, setInput] = useState("");

//   async function handleWeather() {
//     const API_KEY = "b0a50d270234d5ac40b0271b4ff5955a";
//     const url = https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${API_KEY}&units=metric;

//     try {
//       const result = await fetch(url);
//       const response = await result.json();

//       if (response.cod === 200) {
//         setWeather(response);  
//       } else {
//         alert("City not found");
//       }
//     } catch (error) {
//       console.error("Error fetching weather:", error);
//       alert("Something went wrong!");
//     }
//   }

//   return (
//     <div className="app">
//       <h1 className="title">Weather App</h1>
//       <div className="search-box">
//         <input value={input} onChange={(e) => setInput(e.target.value)} type="text"placeholder="Enter city name"className="input-field"/>
//         <button onClick={handleWeather} className="search-button">Get Weather </button>
//       </div>

//       {weather && (
//         <div className="weather-info">
//           <h2>{weather.name}, {weather.sys.country}</h2>
//           <p><strong>Temperature:</strong> {weather.main.temp} °C</p>
//           <p><strong>Feels Like:</strong> {weather.main.feels_like} °C</p>
//           <p><strong>Humidity:</strong> {weather.main.humidity}%</p>
//           <p><strong>Weather:</strong> {weather.weather[0].main} ({weather.weather[0].description})</p>
//           <p><strong>Wind Speed:</strong> {weather.wind.speed} m/s</p>
//           <p><strong>Pressure:</strong> {weather.main.pressure} hPa</p>
//         </div>
//       )}
//     </div>
//   )
// }

// export default App;


import React, { useState } from "react";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [input, setInput] = useState("");

  async function handleWeather() {
    const API_KEY = "b0a50d270234d5ac40b0271b4ff5955a";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${API_KEY}&units=metric`;

    try {
      const result = await fetch(url);
      const response = await result.json();

      if (response.cod === 200) {
        setWeather(response);
      } else {
        alert("City not found");
      }
    } catch (error) {
      console.error("Error fetching weather:", error);
      alert("Something went wrong!");
    }
  }

  return (
    <div className="app">
      <h1 className="title">Weather App</h1>

      <div className="search-box">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          type="text"
          placeholder="Enter city name"
          className="input-field"
        />
        <button onClick={handleWeather} className="search-button">
          Get Weather
        </button>
      </div>

      {weather && (
        <div className="weather-info">
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>
          <p>
            <strong>Temperature:</strong> {weather.main.temp} °C
          </p>
          <p>
            <strong>Feels Like:</strong> {weather.main.feels_like} °C
          </p>
          <p>
            <strong>Humidity:</strong> {weather.main.humidity}%
          </p>
          <p>
            <strong>Weather:</strong> {weather.weather[0].main} (
            {weather.weather[0].description})
          </p>
          <p>
            <strong>Wind Speed:</strong> {weather.wind.speed} m/s
          </p>
          <p>
            <strong>Pressure:</strong> {weather.main.pressure} hPa
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
