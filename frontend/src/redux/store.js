import { configureStore } from "@reduxjs/toolkit";
import weatherReducer from "./weatherSlice";
import authReducer from "./authSlice";
import favoritesReducer from "./favoritesSlice";
import settingsReducer from "./settingsSlice";

const store = configureStore({
  reducer: {
    weather: weatherReducer,
    auth: authReducer,
    favorites: favoritesReducer,
    settings: settingsReducer,
  },
});

export default store;
