const express = require('express');
const router = express.Router();
const { getWeatherByCity, getWeatherForecast } = require('../controllers/weatherController');
const { protect } = require('../middleware/authMiddleware');


router.get("/:city/forecast", protect, getWeatherForecast);
router.get("/:city", protect, getWeatherByCity);

module.exports = router;
