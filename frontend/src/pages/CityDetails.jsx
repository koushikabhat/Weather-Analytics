

import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import "./CityDetails.css";
import { useSelector } from "react-redux";




const CityDetails = () => {
  
  const { unit } = useSelector((state) => state.settings);

  const { cityName } = useParams();
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        setLoading(true);

        const token = localStorage.getItem("token"); 
        const headers = { Authorization: `Bearer ${token}` };


        console.log("City name from params:", cityName);

        const [currentRes, forecastRes] = await Promise.all([
          axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/weather/${cityName}`, { headers }),
          axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/weather/${cityName}/forecast`, { headers }),
        ]);

        
        const current = currentRes?.data?.data;
        const forecastList = forecastRes?.data?.data?.list || [];

        const grouped = {};
        forecastList.forEach((item) => {
          const date = item.dt_txt.split(" ")[0]; // "2025-11-01"
          if (!grouped[date]) {
            grouped[date] = { temps: [], rain: [], wind: [] };
          }
          grouped[date].temps.push(item.main.temp);
          grouped[date].rain.push(item.rain?.["3h"] || 0);
          grouped[date].wind.push(item.wind.speed);
        });

        const formattedForecast = Object.keys(grouped).map((date) => {
          const temps = grouped[date].temps;
          const avg = (arr) =>
            arr.reduce((a, b) => a + b, 0) / (arr.length || 1);

          return {
            day: new Date(date).toLocaleDateString("en-US", { weekday: "short" }),
            temp: Number(avg(temps).toFixed(1)),
            rain: Number(avg(grouped[date].rain).toFixed(2)),
            wind: Number(avg(grouped[date].wind).toFixed(1)),
          };
        });

        setWeather({
          temperature: current?.main?.temp ?? 0,
          condition: current?.weather?.[0]?.main ?? "N/A",
          humidity: current?.main?.humidity ?? "N/A",
          windSpeed: current?.wind?.speed ?? "N/A",
          pressure: current?.main?.pressure ?? "N/A",
          city: current?.name ?? cityName,
        });

        setForecast(formattedForecast);
      } catch (error) {
        console.error("Error fetching weather data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWeatherData();
  }, [cityName, unit]);

  const convertTemp = (temp) => unit === "imperial" ? (temp * 9) / 5 + 32 : temp;


  if (loading) return <div className="city-details"><h3>Loading weather data...</h3></div>;
  if (!weather) return <div className="city-details"><h3>No data found.</h3></div>;

  return (
    <div className="city-details">
      <Link to="/dashboard" className="back-btn">← Back</Link>
      <h2 className="city-title">{weather.city}</h2>

      <div className="details-overview">


        <div className="details-card">
          <h3>🌤️ Current Weather : {weather.condition}</h3>
          {/* <p className="big-temp"> <span className="spand">🌡️ Feels like: </span> {weather.temperature}°C</p> */}
          <p className="big-temp">🌡️ Feels like: {convertTemp(weather.temperature)}°{unit === "metric" ? "C" : "F"}</p>
          <p className="big-temp"><span className="spand">💧 Humidity: </span>{weather.humidity}%</p>
          <p className="big-temp"> <span className="spand">💨 Wind: </span>{weather.windSpeed} km/h</p>
          <p className="big-temp"> <span className="spand">🌍 Pressure:</span> {weather.pressure} hPa</p>
        </div>






        <div className="chart-section">


          <h3>📈 5-Day Weather Trends</h3>
          <ResponsiveContainer width="98%" height={300}>
            <LineChart data={forecast}>
              <CartesianGrid stroke="#444" strokeDasharray="3 3" />

              
              <XAxis 
                dataKey="day" 
                stroke="#fff"
                tick={{ fill: "black", fontSize: 20, fontWeight: 500 }} // Label color & style
              />

              
              <YAxis 
                stroke="#fff" 
                tick={{ fill: "black", fontSize: 20, fontWeight: 500 }}
              />

              {/* Tooltip with custom background & text color */}
              <Tooltip 
                contentStyle={{ backgroundColor: "#1e1e1e", border: "none" }} 
                labelStyle={{ color: "#ffcc00" }} 
                itemStyle={{ color: "#ffffff" }} 
              />

              {/* Legend color customization */}
              <Legend 
                wrapperStyle={{ color: "#fff", fontSize: 14 }}
              />

              {/* Lines with distinct colors */}
              <Line
                type="monotone"
                dataKey="temp"
                stroke="#ff4500"
                strokeWidth={2.5}
                name="Temperature (°C)"
                // name="convertTemp(weather.temperature)}°{unit === "metric" ? "C" : "F""
                dot={{ fill: "#ff4500" }}
                activeDot={{ r: 8 }}
              />

              <Line
                type="monotone"
                dataKey="rain"
                stroke="#00bfff"
                strokeWidth={2.5}
                name="Precipitation (mm)"
                dot={{ fill: "#00bfff" }}
                activeDot={{ r: 8 }}
              />
              <Line
                type="monotone"
                dataKey="wind"
                stroke="#00fa9a"
                strokeWidth={2.5}
                name="Wind Speed (km/h)"
                dot={{ fill: "#00fa9a" }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>



        </div>
      </div>
    </div>
  );
};

export default CityDetails;
