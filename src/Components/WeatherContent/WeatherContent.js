import React from 'react';
import ReactAnimatedWeather from "react-animated-weather";
import { Loader } from '../Loader';
import "./weather-content.scss";

const WeatherContent = ({ weatherData, isLoading }) => {

  // for getting current date
  const getcurrentDate = () => {
    const options = {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    };
    const currentDate = new Date().toLocaleDateString("en-US", options);
    return currentDate;
  };

  return (
    <>
      {isLoading ? <Loader />
        :
        <div className="weather-content-container">
          <div className="city">
            <h2>{weatherData?.city}, {weatherData?.country}</h2>
          </div>

          <div className="date">
            <span>{getcurrentDate()}</span>
          </div>

          <div className="temp">
            <img
              src={weatherData?.daily[0]?.condition.icon_url}
              alt={weatherData?.daily[0]?.condition.description}
              className="temp-icon"
            />
            <div style={{ marginTop: '-1rem' }}>
              {weatherData?.daily[0]?.temperature?.day}
              <sup className="temp-degree">°C</sup>

            </div>
          </div>

          <p className="weather-desc">{weatherData?.daily[0]?.condition?.description}</p>

          <div className="weather-info">
            <div className="col">
              <ReactAnimatedWeather icon="WIND" size={40} />
              <div className="wind-speed">
                <p>{Math.floor((weatherData?.daily[0]?.wind?.speed * 18) / 5)} km/hr</p>
                <p>Wind speed</p>
              </div>
            </div>

            <div className="col">
              <ReactAnimatedWeather icon="RAIN" size={40} />
              <div className="wind-humidity">
                <p>{weatherData?.daily[0]?.temperature?.humidity}%</p>
                <p>Humidity</p>
              </div>
            </div>
          </div>
        </div>}
    </>
  );
};

export default WeatherContent;
