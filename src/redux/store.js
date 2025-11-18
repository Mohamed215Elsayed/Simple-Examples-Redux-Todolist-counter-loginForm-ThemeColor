import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./reducers/rootReducer";

// Load state from localStorage
function loadState() {
  try {
    const state = localStorage.getItem("reduxState");
    return state ? JSON.parse(state) : undefined;
  } catch (err) {
    return undefined;
  }
}

const persistedState = loadState();

const store = configureStore({
  reducer: rootReducer,
  preloadedState: persistedState,
  //  devTools: true, // (default)
  //  devTools: false
});

// Save to localStorage on every change
store.subscribe(() => {
  localStorage.setItem("reduxState", JSON.stringify(store.getState()));
});

export default store;
