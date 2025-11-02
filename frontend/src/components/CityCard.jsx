
import React from "react";
import { Link } from "react-router-dom";
import "./CityCard.css";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../redux/favoritesSlice";



const CityCard = ({ city }) => {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.favorites);

  const isFavorite = favorites.includes(city.name);

  const toggleFavorite = (e) => {
    e.preventDefault(); 
    if (isFavorite) {
      dispatch(removeFavorite(city.name));
    } else {
      dispatch(addFavorite(city.name));
    }
  };

  const { unit } = useSelector((state) => state.settings);

  const convertedTemp = unit === "metric" ? city.temperature : (city.temperature * 9) / 5 + 32;

  return (
    <Link to={`/city/${city.name}`} className="city-card-link">
      <div className="city-card">

        <div className="card-header">
          <h3>{city.name}</h3>


          <button
            className={`favorite-btn ${isFavorite ? "active" : ""}`}
            onClick={toggleFavorite}
            title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          >
            {isFavorite ? "❤️" : "click 🤍"}
          </button>


        </div>

        
        <p className="temp">
          {convertedTemp.toFixed(1)}°{unit === "metric" ? "C" : "F"}
        </p>


        <p className="condition">
          {city.condition === "Clouds"
            ? "☁️"
            : city.condition === "Rain"
            ? "🌧️"
            : city.condition === "Clear"
            ? "☀️"
            : "🌤️"}{" "}
          {city.condition}
        </p>

        <div className="extra-info">
          <span>💧 {city.humidity}%</span>
          <span>💨 {city.wind} km/h</span>
        </div>
      </div>
    </Link>
  );
};

export default CityCard;
