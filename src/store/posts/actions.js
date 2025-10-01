import { postsActionTypes } from './reducer';

export const fetchPostsRequest = () => ({ type: postsActionTypes.FETCH_REQUEST });
export const fetchPostsSuccess = (posts) => ({ type: postsActionTypes.FETCH_SUCCESS, payload: posts });
export const fetchPostsFailure = (error) => ({ type: postsActionTypes.FETCH_FAILURE, error });

export const addPostRequest = () => ({ type: postsActionTypes.ADD_REQUEST });
export const addPostSuccess = (post) => ({ type: postsActionTypes.ADD_SUCCESS, payload: post });
export const addPostFailure = (error) => ({ type: postsActionTypes.ADD_FAILURE, error });

export const updatePostRequest = () => ({ type: postsActionTypes.UPDATE_REQUEST });
export const updatePostSuccess = (post) => ({ type: postsActionTypes.UPDATE_SUCCESS, payload: post });
export const updatePostFailure = (error) => ({ type: postsActionTypes.UPDATE_FAILURE, error });

export const deletePostRequest = () => ({ type: postsActionTypes.DELETE_REQUEST });
export const deletePostSuccess = (id) => ({ type: postsActionTypes.DELETE_SUCCESS, payload: id });
export const deletePostFailure = (error) => ({ type: postsActionTypes.DELETE_FAILURE, error }); 