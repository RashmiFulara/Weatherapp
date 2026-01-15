import { useAppSelector } from "../app/hooks.ts";
import "./weatherView.scss";

export const WeatherView = () => {
  const { data, loading, error } = useAppSelector(s => s.weather);

  if (loading) return <p className="weather-loading">Loading...</p>;
  if (error) return <p className="weather-error" role="alert">{error}</p>;
  if (!data) return <p className="weather-no-data">No data found.</p>;

  return (
    <div className="weather-view">
      <p>Weather Description: {data.description}</p>
      <p>Min Temperature: {data.tempMin} °C</p>
      <p>Max Temperature: {data.tempMax} °C</p>
      <p>Humidity: {data.humidity}%</p>
    </div>
  );
};
