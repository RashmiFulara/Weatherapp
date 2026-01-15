import { useState } from "react";
import { useAppDispatch } from "../app/hooks.ts";
import { getWeather } from "./weatherSlice.tsx";
import "./weatherForm.scss";

export const WeatherForm = () => {
  const [city, setCity] = useState("Milan");
  const dispatch = useAppDispatch();

  return (
    <form
      className="weather-form"
      onSubmit={e => {
        e.preventDefault();
        dispatch(getWeather(city));
      }}
    >
      <label htmlFor="city-input">City</label>
      <input id="city-input" value={city} onChange={e => setCity(e.target.value)} placeholder="Enter city name" />
      <button type="submit" disabled={city.trim() === ""}>Get Weather</button>
    </form>
  );
};
