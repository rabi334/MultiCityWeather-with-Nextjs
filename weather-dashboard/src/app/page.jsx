'use client';

import { useState } from "react";
import CitySearch from "../components/CitySearch";
import WeatherList from "../components/WeatherList";
import style from "../styles/CityweatherCard.module.css"; 

export default function HomePage() {
  const [cities, setCities] = useState([]);

  const addCity = (newCity) => {
    if (!cities.includes(newCity)) {
      setCities([...cities, newCity]);
    }
  };

  const removeCity = (cityToRemove) => {
    setCities(cities.filter((city) => city !== cityToRemove));
  };

  return (
    <>
      <CitySearch onAddCity={addCity} cities={cities} />
      <div className={style.container2InApp}>
        <WeatherList
          cities={cities}
          onRemove={removeCity}
          className={style.dispalyFlex}
        />
      </div>
    </>
  );
}