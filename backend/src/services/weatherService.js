const axios = require("axios");


const BASE_URL = "https://api.openweathermap.org/data/2.5";


//this is for current weather data
const getCurrentWeather = async (city) => {

    console.log("inside getCurrentWeather service function");


    const response  = await axios.get(`${BASE_URL}/weather`, {
        params:{
            q : city,
            units: "metric",
            appid: process.env.OPENWEATHER_API_KEY,
        },
    });


    //debug 
    // console.log("Weather response: inside the service ", response);
    return response?.data;
};





//this is for forecast data
const getForecastByCity = async (city) => {
  
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        q: city,
        units: "metric",
        appid: process.env.OPENWEATHER_API_KEY,
      },
    });

    console.log("Forecast response: inside the service ", response);
    return response.data;
};


module.exports = { getCurrentWeather, getForecastByCity };

  