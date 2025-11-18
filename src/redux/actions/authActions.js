import {
  LOGIN_START,
  LOGIN_SUCCESS,
  LOGIN_FAIL,
  LOGOUT,
} from "../types/authTypes";

export const loginUser = (email, password) => {
  return async (dispatch) => {
    dispatch({ type: LOGIN_START });

    try {
      // Fake API Example
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: email, password }),
      });
      const data = await res.json();

      if (res.ok) {
        dispatch({
          type: LOGIN_SUCCESS,
          payload: { user: data, token: data.token },
        });
      } 
      else {
        dispatch({ type: LOGIN_FAIL });
      }
    } catch (err) {
      dispatch({ type: LOGIN_FAIL });
    }
  };
};

export const logout = () => ({ type: LOGOUT });
