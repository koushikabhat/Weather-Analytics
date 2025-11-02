import React from "react";
import { useState } from "react";
import "./Navbar.css";
import axios from "axios"; 
import { useSelector } from "react-redux";
import { toggleUnit } from "../redux/settingsSlice";


import { useDispatch } from "react-redux";
import { addCity } from "../redux/weatherSlice";



const Navbar = () => {

  const dispatch = useDispatch();


  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSettings, setShowSettings] = useState(false);


  const { unit } = useSelector((state) => state.settings);



  //handle chang in search
  const handlechange = async(e)=>{
    // console.log("handlechange called");
    const value = e.target.value.trim();

    // console.log("Search input value:", value);
    if (!value ||  value.length <= 3) {
      setSuggestions([]);
      return;
    }

    try
    {
      console.log("Fetching city suggestions for:", value);
      const res = await axios.get( `https://api.openweathermap.org/geo/1.0/direct?q=${value}&limit=5&appid=${import.meta.env.VITE_API_KEY}`);
      setSuggestions(res.data);

    }
    catch(error)
    {
      console.error("Error fetching city suggestions:", error);
    }
  }

  const handleSelectCity = (city) => {
    const selectedCity = `${city.name}`;
    setQuery(selectedCity);
    setSuggestions([]);

    // console.log("above dispatch");
    dispatch(addCity(selectedCity)); 
  };
  


  //toggle for settings
  const handleToggleSettings = () => {
    setShowSettings((prev) => !prev);
  };

  //unit 

  const handleToggleUnit = () => {
    dispatch(toggleUnit());
  }
  
  return (
    <nav className="navbar">
      <div className="navbar-title">🌦️ Weather Analytics</div>

      
      <div className="navbar-right">
        <div className="search-container">
            <input
              type="text"
              placeholder="Search city..."
              className="search-input"
              query={query}
              onChange={(e) => handlechange(e)}
            />

            {/* drop down suggestions */}
            {
              suggestions.length > 0 &&(
                <ul className="suggestions">
                  {
                    suggestions.map((city, index)=>(
                      <li key={index} onClick={()=> handleSelectCity(city)}> 
                        {city.name}, {city.state ? city.state + ", " : ""}
                        {city.country}
                      </li>
                  ))}
                </ul>
              )

            }
        </div>

        <div className="settings-container">
          <button className="settings-btn" onClick={() => handleToggleSettings()}>
              ⚙️
          </button>
          {showSettings &&(
              <div className="settings-dropdown">
              <h4>Settings</h4>
              <p>
                Temperature Unit:{" "}
                <strong>{unit === "metric" ? "Celsius" : "Fahrenheit"}</strong>
              </p>
              <button className="toggle-btn" onClick={()=> handleToggleUnit()}>
                Switch to {unit === "metric" ? "°F" : "°C"}
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

