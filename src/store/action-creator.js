import axios from "axios";
import { SEARCH_WEATHER } from "./action-types";

export const actionSearchWeather = (data) => ({ type: SEARCH_WEATHER, payload: data });

const weatherApi = {
  // key: 'e8736ac6c8148b01853b889665684d7c',
  // baseUrl: 'https://api.openweathermap.org/data/2.5/weather'
  key: "b03a640e5ef6980o4da35b006t5f2942",
  baseUrl: "https://api.shecodes.io/weather/v1/forecast",
}

export function searchWeather(requestData) {
  return (dispatch) => {
    return new Promise((resolve) => {
      const payloads = requestData;
      const axiosConfig = {
        headers: {
          'Content-Type': 'application/json;charset=utf-8',
        },
      };

      // let apiUrl = `${weatherApi.baseUrl}?q=${payloads}&appid=${weatherApi.key}&units=metric`;
      let apiUrl = `${weatherApi.baseUrl}?query=${payloads}&key=${weatherApi.key}&units=metric`;
      try {
        axios.get(
          apiUrl,
          axiosConfig,
        )
          .then((response) => {
            const { status, data } = response;
            dispatch(actionSearchWeather({ status, data }));
            resolve({ status, data });
          })
          .catch((error) => {
            const { status, data } = error.response;
            dispatch(actionSearchWeather({ status, data }));
            resolve({ status, data });
          });
      } catch (error) {
        dispatch(actionSearchWeather(error));
        resolve(error);
      }
    });
  };
}