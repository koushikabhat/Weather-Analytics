const { getCurrentWeather, getForecastByCity } = require('../services/weatherService');


const getWeatherByCity = async (req, res) => {
  try
  {

    //debug
    console.log("inside getWeatherByCity controller");


    const city = req.params.city;
    const data = await getCurrentWeather(city);
 
    //debug 
    // console.log("Weather data:", data);

    return res.status(200).json({data : data, success : true, message : "Weather data fetched successfully"});
  }
  catch(error)
  {
    console.log("Error fetching current weather:", error);
    return res.status(500).json({ message: "Error fetching current weather", error: error.message });
  }
};



const getWeatherForecast = async (req, res) => {
    try 
    {
      const city = req.params.city;

      const data = await getForecastByCity(city);

      if(!data || data.cod !== "200") 
      {
        return res.status(404).json({ message: "Forecast data not found for the specified city" });
      }

      return res.status(200).json({data : data, success : true, message : "Forecast data fetched successfully"});
    } 
    catch(error) 
    {
      console.log("Error fetching forecast:", error);
      return res.status(500).json({ message: "Error fetching forecast", error: error.message });
    }
};

module.exports = { getWeatherByCity, getWeatherForecast };
