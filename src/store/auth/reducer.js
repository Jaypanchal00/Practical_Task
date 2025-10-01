const initialState = {
  user: null,
  loading: false,
  error: null,
};

export const authActionTypes = {
  LOGIN_REQUEST: 'auth/login_request',
  LOGIN_SUCCESS: 'auth/login_success',
  LOGIN_FAILURE: 'auth/login_failure',
  LOGOUT: 'auth/logout',
};

export function authReducer(state = initialState, action) {
  switch (action.type) {
    case authActionTypes.LOGIN_REQUEST:
      return { ...state, loading: true, error: null };
    case authActionTypes.LOGIN_SUCCESS:
      return { ...state, loading: false, user: action.payload };
    case authActionTypes.LOGIN_FAILURE:
      return { ...state, loading: false, error: action.error };
    case authActionTypes.LOGOUT:
      return { ...state, user: null };
    default:
      return state;
  }
} 