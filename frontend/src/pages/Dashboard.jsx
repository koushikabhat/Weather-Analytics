

import React, { useEffect, useState } from "react";
import CityCard from "../components/CityCard.jsx";
import "./Dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchWeatherData } from "../redux/weatherSlice";

const Dashboard = () => {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const quotes = [
    "“Wherever you go, no matter what the weather, always bring your own sunshine.” ☀️",
    "“Climate is what we expect, weather is what we get.” ⛅",
    "“Rain is just confetti from the sky.” 🌧️",
    "“Storms make trees take deeper roots.” 🌪️",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const dispatch = useDispatch();
  const { cities, weatherData, loading, error } = useSelector(
    (state) => state.weather
  );
  const { favorites } = useSelector((state) => state.favorites);

  useEffect(() => {
    dispatch(fetchWeatherData(cities));
  }, [dispatch, cities]);

  if (loading) return <p className="loading">Loading weather data...</p>;
  if (error) return <p className="error">Error: {error}</p>;

  const favoriteCitiesData = weatherData.filter((city) =>
    favorites.includes(city.name)
  );

  return (
    <div className="dashboard">
      <h2 className="dashboard-title fade-in">Major Cities of India</h2>
      <p className="weather-quote fade-in">{quotes[quoteIndex]}</p>

      <div className="city-card-container">
        {weatherData.map((city, index) => (
          <div
            key={city.name}
            className="slide-up"
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <CityCard city={city} />
          </div>
        ))}
      </div>

      {/* Favorite Section */}
      {favoriteCitiesData.length > 0 && (
        <>
          <h2 className="dashboard-title fade-in">⭐ Favorite Cities</h2>
          <div className="city-card-container">
            {favoriteCitiesData.map((city, index) => (
              <div
                key={city.name}
                className="slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CityCard city={city} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
