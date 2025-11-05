'use client';

import style from "../styles/CityweatherCard.module.css";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";


import humidityImg from "../assets/images/humidity.png";
import clearImg from "../assets/images/clear.png";
import windImg from "../assets/images/wind.png";
import mistImg from "../assets/images/mist.png";
import rainImg from "../assets/images/rain.png";
import drizzleImg from "../assets/images/drizzle.png";
import cloudsImg from "../assets/images/clouds.png";
import snowImg from "../assets/images/snow.png";

export default function CityweatherCard({ city, onRemove }) {
  const iconMap = {
    "01d": clearImg, "01n": clearImg,
    "02d": cloudsImg, "02n": cloudsImg,
    "03d": cloudsImg, "03n": cloudsImg,
    "04d": drizzleImg, "04n": drizzleImg,
    "09d": rainImg, "09n": rainImg,
    "10d": rainImg, "10n": rainImg,
    "13d": snowImg, "13n": snowImg,
    "50d": mistImg, "50n": mistImg,
  };

  const fetchWeather = async () => {
    try {
      const { data } = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather`,
        {
          params: {
            q: city,
            appid: process.env.NEXT_PUBLIC_APP_ID,
            units: "metric",
          },
        }
      );

      return {
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temprature: Math.floor(data.main.temp),
        location: data.name,
        icon: iconMap[data.weather[0].icon] || clearImg,
      };
    } catch (error) {
      if (error.response) {
        alert(error.response.data.message);
        console.error("API error:", error.response.status);
      } else if (error.request) {
        console.error("Request error:", error.request);
      } else {
        console.error("Axios error:", error.message);
      }
      return null;
    }
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ["weather", city],
    queryFn: fetchWeather,
    enabled: !!city,
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) return <div>Loading {city}...</div>;
  if (isError || !data) return <div>Error loading {city} data.</div>;

  return (
    <div className={style.container}>
      <div className={style.weather}>
        <Image src={data.icon} className={style.weatherIcon} alt="Weather Icon" />
        <h1 className="temp">{data.temprature}°c</h1>
        <h2 className="city">{data.location}</h2>

        <div className={style.details}>
          <div className={style.col}>
            <Image src={humidityImg} alt="Humidity" />
            <div>
              <p className={style.humidity}>{data.humidity}%</p>
              <p>Humidity</p>
            </div>
          </div>
          <div className={style.col}>
            <Image src={windImg} alt="Wind Speed" />
            <div>
              <p className={style.wind}>{data.windSpeed}km/h</p>
              <p>Wind Speed</p>
            </div>
          </div>
        </div>
      </div>
      <button className={style.removeButton} onClick={() => onRemove(city)}>
        Remove
      </button>
    </div>
  );
}