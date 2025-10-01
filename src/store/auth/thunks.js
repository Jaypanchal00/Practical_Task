import axios from 'axios';
import { loginRequest, loginSuccess, loginFailure } from './actions';

export async function apiLogin(dispatch, username, password) {
  try {
    dispatch(loginRequest());
    const { data } = await axios.get(`/users?username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`);
    const user = Array.isArray(data) && data.length ? data[0] : null;
    if (!user) {
      throw new Error('Invalid credentials');
    }
    dispatch(loginSuccess({ id: user.id, username: user.username }));
  } catch (error) {
    dispatch(loginFailure(error.message));
  }
}

export async function apiSignup(dispatch, username, password) {
  try {
    dispatch(loginRequest());
    const existing = await axios.get(`/users?username=${encodeURIComponent(username)}`);
    if (Array.isArray(existing.data) && existing.data.length) {
      throw new Error('Username already taken');
    }
    const { data: created } = await axios.post('/users', { username, password });
    dispatch(loginSuccess({ id: created.id, username: created.username }));
  } catch (error) {
    dispatch(loginFailure(error.message));
  }
} 