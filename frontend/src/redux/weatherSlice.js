import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";



export const fetchWeatherData = createAsyncThunk(
  "weather/fetchWeatherData",
  async (cities, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");

     
      
      const requests = cities.map((city) =>
        axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/weather/${city}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
      );

      const responses = await Promise.all(requests);

      // format response data
      const formatted = responses.map((res) => {
        const data = res.data.data;
        return {
          name: data.name,
          temperature: data.main.temp,
          condition: data.weather[0].main,
          humidity: data.main.humidity,
          wind: data.wind.speed,
        };
      });

      return formatted;
    } catch (err) {
      return rejectWithValue(
        err.response?.data || "Failed to fetch weather data"
      );
    }
  }
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    cities: ["Chennai", "Bangalore", "Delhi"],
    weatherData: [],
    loading: false,
    error: null,
  },
  reducers: {
    addCity: (state, action) => {
      // console.log("Adding city:", action.payload);
      if (!state.cities.includes(action.payload)) {
        state.cities.push(action.payload);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeatherData.fulfilled, (state, action) => {
        state.loading = false;
        state.weatherData = action.payload;
      })
      .addCase(fetchWeatherData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { addCity } = weatherSlice.actions;
export default weatherSlice.reducer;
