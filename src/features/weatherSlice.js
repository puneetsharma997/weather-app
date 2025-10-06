import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  weather: null,
};

const weatherApi = {
  key: "b03a640e5ef6980o4da35b006t5f2942",
  baseUrl: "https://api.shecodes.io/weather/v1/forecast",
};

// preventing extra api call if payload body is same
let previousPayload = null;
let previousData = null;

// call api here using create async thunk
export const searchWeatherFunction = createAsyncThunk(
  "weather/searchWeatherFunction",
  async (requestData) => {
    // Check if the current payload matches the previous payload
    if (previousPayload === requestData) {
      return previousData;
    }
    try {
      let apiUrl = `${weatherApi.baseUrl}?query=${requestData}&key=${weatherApi.key}&units=metric`;
      const response = await axios.get(apiUrl);
      const dataObj = {
        data: response?.data,
        status: response?.status,
      };
      // Cache the response for future use
      previousPayload = requestData;
      previousData = dataObj;
      return dataObj;
    } catch (error) {
      const dataObj = {
        data: error?.response?.data,
        status: error?.response?.status,
      };
      // Cache the error response for future use
      previousPayload = requestData;
      previousData = dataObj;
      return dataObj;
    }
  }
);

// make a slice for reducer
export const weatherSlice = createSlice({
  name: "weather",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(searchWeatherFunction.fulfilled, (state, action) => {
      state.weather = action.payload;
    });
  },
});
