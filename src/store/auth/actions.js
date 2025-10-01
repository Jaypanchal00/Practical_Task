import { authActionTypes } from './reducer';

export const loginRequest = () => ({ type: authActionTypes.LOGIN_REQUEST });
export const loginSuccess = (user) => ({ type: authActionTypes.LOGIN_SUCCESS, payload: user });
export const loginFailure = (error) => ({ type: authActionTypes.LOGIN_FAILURE, error });
export const logout = () => ({ type: authActionTypes.LOGOUT }); 