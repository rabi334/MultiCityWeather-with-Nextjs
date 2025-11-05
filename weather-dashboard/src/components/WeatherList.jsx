'use client';

import CityweatherCard from "../components/CityweatherCard"; // assuming it's a component, not a CSS module

export default function WeatherList({ cities, onRemove, className }) {
  return (
    <div className={className}>
      {cities.map((city) => (
        <CityweatherCard key={city} city={city} onRemove={onRemove} />
      ))}
    </div>
  );
}