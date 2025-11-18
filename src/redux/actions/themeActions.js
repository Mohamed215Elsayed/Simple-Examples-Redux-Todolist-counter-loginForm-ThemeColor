import { SET_THEME } from "../types/themeTypes";

export const setTheme = (mode) => {
  return {
    type: SET_THEME,
    payload: mode,
  };
};
