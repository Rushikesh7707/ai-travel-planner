
"use client";

import { useEffect, useState } from "react";

type WeatherData = {
  temperature_2m: number;
  relative_humidity_2m: number;
  weather_code: number;
  wind_speed_10m: number;
};

type ForecastData = {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_probability_max: number[];
};

type WeatherProps = {
  destination: string;
};

function getWeatherDescription(code: number) {
  if (code === 0) return "Clear Sky ☀️";
  if ([1, 2, 3].includes(code)) return "Partly Cloudy ⛅";
  if ([45, 48].includes(code)) return "Foggy 🌫️";
  if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle 🌦️";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "Rainy 🌧️";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "Snowy ❄️";
  if ([95, 96, 99].includes(code)) return "Thunderstorm ⛈️";

  return "Weather information available";
}

export default function Weather({ destination }: WeatherProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchWeather() {
      try {
        setLoading(true);
        setError("");
        setWeather(null);

        // Find destination coordinates
        const geoResponse = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(destination)}&count=1&language=en&format=json`
        );

        if (!geoResponse.ok) {
          throw new Error("Unable to find destination.");
        }

        const geoData = await geoResponse.json();
        const location = geoData.results?.[0];

        if (!location) {
          throw new Error("Destination not found.");
        }

        // Get weather information
       const weatherResponse = await fetch(
  `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=7&timezone=auto`
);

        if (!weatherResponse.ok) {
          throw new Error("Unable to fetch weather.");
        }

        const weatherData = await weatherResponse.json();

        setWeather(weatherData.current);
        setForecast(weatherData.daily);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    if (destination.trim()) {
      fetchWeather();
    }
  }, [destination]);

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-5">
        🌤️ Destination Weather
      </h3>

      {loading && (
        <p className="text-gray-500">
          Loading weather information...
        </p>
      )}

      {error && (
        <p className="text-red-500">
          {error}
        </p>
      )}

      {weather && (
        <>
          <p className="text-4xl font-bold text-blue-600 mb-2">
            {weather.temperature_2m}°C
          </p>

          <p className="text-lg font-semibold text-gray-700 mb-5">
            {getWeatherDescription(weather.weather_code)}
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-gray-500 text-sm">
                💧 Humidity
              </p>
              <p className="text-xl font-bold text-blue-600">
                {weather.relative_humidity_2m}%
              </p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-gray-500 text-sm">
                💨 Wind Speed
              </p>
              <p className="text-xl font-bold text-green-600">
                {weather.wind_speed_10m} km/h
              </p>
            </div>
          </div>

          <p className="text-xs text-gray-400 mt-4">
            Weather data provided by Open-Meteo.
          </p>
          {forecast && (
  <div className="mt-8">
    <h4 className="text-xl font-bold text-gray-800 mb-4">
      📅 7-Day Weather Forecast
    </h4>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {forecast.time.map((date, index) => (
        <div
          key={date}
          className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-xl p-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          <p className="font-bold text-blue-800 mb-3">
            {new Date(date + "T00:00:00").toLocaleDateString(
              "en-US",
              { weekday: "long", month: "short", day: "numeric" }
            )}
          </p>

          <p className="text-sm text-gray-600 mb-2">
            {getWeatherDescription(forecast.weather_code[index])}
          </p>

          <p className="text-lg font-bold text-blue-600">
            {forecast.temperature_2m_max[index]}°C /{" "}
            {forecast.temperature_2m_min[index]}°C
          </p>

          <p className="text-sm text-gray-600 mt-2">
            🌧️ Rain Probability:{" "}
            {forecast.precipitation_probability_max[index] ?? "N/A"}%
          </p>
        </div>
      ))}
    </div>
  </div>
)}
        </>
      )}
    </div>
  );
}
