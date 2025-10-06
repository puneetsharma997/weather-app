import { SEARCH_WEATHER } from './action-types';

const initialState = {
  weather: null,
}

export const weatherReducer = (state = initialState, action) => {
  switch (action.type) {
    case SEARCH_WEATHER:
      return { ...state, weather: action.payload };
    default:
      return state;
  }
}