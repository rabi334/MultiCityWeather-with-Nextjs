'use client';

import { useState, useRef } from "react";
import Image from "next/image";
import style from "../styles/CityweatherCard.module.css"; 
import searchImg from "../assets/images/search.png";     

export default function CitySearch({ onAddCity, cities }) {
  const inputRef = useRef();
  const [inputCity, setInputCity] = useState("");

  const handleAdd = () => {
    const city = inputCity.trim();
    if (city === "") {
      alert("Please enter a city name.");
      return;
    }
    if (cities.includes(city)) {
      alert(`${city} is already added.`);
      return;
    }
    onAddCity(city);
    setInputCity("");
  };

  return (
    <div className={style.citySearchContainer}>
      <h1>🌦️ Multi-City Weather</h1>
      <div className={style.search}>
        <input
          ref={inputRef}
          className={style.inputSearch}
          type="text"
          placeholder="Enter city"
          value={inputCity}
          onChange={(e) => setInputCity(inputRef.current.value)}
        />
        <button className={style.searchButton1} onClick={handleAdd}>
          <Image
            src={searchImg}
            alt="search"
            className={style.searchImg}
          />
        </button>
      </div>
    </div>
  );
}