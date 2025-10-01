import axios from 'axios';
import {
  fetchPostsRequest,
  fetchPostsSuccess,
  fetchPostsFailure,
  addPostRequest,
  addPostSuccess,
  addPostFailure,
  updatePostRequest,
  updatePostSuccess,
  updatePostFailure,
  deletePostRequest,
  deletePostSuccess,
  deletePostFailure,
} from './actions';

const API_BASE = '/posts';

export async function apiFetchPosts(dispatch) {
  try {
    dispatch(fetchPostsRequest());
    const { data } = await axios.get(API_BASE);
    dispatch(fetchPostsSuccess(data));
  } catch (error) {
    dispatch(fetchPostsFailure(error.message));
  }
}

export async function apiAddPost(dispatch, post) {
  try {
    dispatch(addPostRequest());
    const { data } = await axios.post(API_BASE, post);
    dispatch(addPostSuccess(data));
  } catch (error) {
    dispatch(addPostFailure(error.message));
  }
}

export async function apiUpdatePost(dispatch, id, updates) {
  try {
    dispatch(updatePostRequest());
    const { data } = await axios.put(`${API_BASE}/${id}`, updates);
    dispatch(updatePostSuccess(data));
  } catch (error) {
    dispatch(updatePostFailure(error.message));
  }
}

export async function apiDeletePost(dispatch, id) {
  try {
    dispatch(deletePostRequest());
    await axios.delete(`${API_BASE}/${id}`);
    dispatch(deletePostSuccess(id));
  } catch (error) {
    dispatch(deletePostFailure(error.message));
  }
} 