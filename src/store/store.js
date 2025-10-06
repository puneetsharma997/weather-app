import { applyMiddleware, combineReducers, createStore } from "redux";
import { weatherReducer } from "./reducer";

// Asyncronous action creators
import thunk from "redux-thunk";

// Combine the different redux states to one
const rootReducer = combineReducers({
  weatherReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk));

// window.myStore = store;

export default store;
