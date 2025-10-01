const initialState = {
  items: [],
  loading: false,
  error: null,
};

export const postsActionTypes = {
  FETCH_REQUEST: 'posts/fetch_request',
  FETCH_SUCCESS: 'posts/fetch_success',
  FETCH_FAILURE: 'posts/fetch_failure',
  ADD_REQUEST: 'posts/add_request',
  ADD_SUCCESS: 'posts/add_success',
  ADD_FAILURE: 'posts/add_failure',
  UPDATE_REQUEST: 'posts/update_request',
  UPDATE_SUCCESS: 'posts/update_success',
  UPDATE_FAILURE: 'posts/update_failure',
  DELETE_REQUEST: 'posts/delete_request',
  DELETE_SUCCESS: 'posts/delete_success',
  DELETE_FAILURE: 'posts/delete_failure',
};

export function postsReducer(state = initialState, action) {
  switch (action.type) {
    case postsActionTypes.FETCH_REQUEST:
    case postsActionTypes.ADD_REQUEST:
    case postsActionTypes.UPDATE_REQUEST:
    case postsActionTypes.DELETE_REQUEST:
      return { ...state, loading: true, error: null };
    case postsActionTypes.FETCH_SUCCESS:
      return { ...state, loading: false, items: action.payload };
    case postsActionTypes.ADD_SUCCESS:
      return { ...state, loading: false, items: [...state.items, action.payload] };
    case postsActionTypes.UPDATE_SUCCESS:
      return {
        ...state,
        loading: false,
        items: state.items.map((p) => (p.id === action.payload.id ? action.payload : p)),
      };
    case postsActionTypes.DELETE_SUCCESS:
      return {
        ...state,
        loading: false,
        items: state.items.filter((p) => p.id !== action.payload),
      };
    case postsActionTypes.FETCH_FAILURE:
    case postsActionTypes.ADD_FAILURE:
    case postsActionTypes.UPDATE_FAILURE:
    case postsActionTypes.DELETE_FAILURE:
      return { ...state, loading: false, error: action.error || 'Something went wrong' };
    default:
      return state;
  }
} 