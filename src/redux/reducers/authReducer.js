import {
  LOGIN_START,
  LOGIN_SUCCESS,
  LOGIN_FAIL,
  LOGOUT,
} from "../types/authTypes";

const initialState = {
  loading: false,
  isAuthenticated: false,
  user: null,
  token: null,
};

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case LOGIN_START:
      return {
        ...state,
        loading: true,
      };

    case LOGIN_SUCCESS:
      return {
        ...state,
        loading: false,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
      };

    case LOGIN_FAIL:
      return {
        ...initialState,
        loading: false,
      };

    case LOGOUT:
      return initialState;

    default:
      return state;
  }
}
