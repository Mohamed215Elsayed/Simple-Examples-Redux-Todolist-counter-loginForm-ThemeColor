import { combineReducers } from "redux";
import themeReducer from "./themeReducer";
import counterReducer from "./counterReducer";
import authReducer from "./authReducer";
import todoReducer from "./todoReducer";

const rootReducer = combineReducers({
  theme: themeReducer,
  counter: counterReducer,
  auth: authReducer,
  todos: todoReducer,
});

export default rootReducer;
