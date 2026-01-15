import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { WeatherData } from "../types/weather.ts";
import { fetchWeather } from "./weatherService.ts";

interface WeatherState {
  data: WeatherData | null;
  loading: boolean;
  error: string | null;
}

const initialState: WeatherState = {
  data: null,
  loading: false,
  error: null,
};

export const getWeather = createAsyncThunk(
  "weather/getWeather",
  async (city: string) => fetchWeather(city)
);

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getWeather.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getWeather.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getWeather.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Unknown error";
      });
  },
});

export default weatherSlice.reducer;
