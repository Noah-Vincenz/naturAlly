import {AuthInitialState} from './state';
import {
  UPDATE_USER_DETAIL_FAILURE,
  UPDATE_USER_DETAIL_SUCCESS,
  USER_DETAIL_FAILURE,
  USER_DETAIL_SUCCESS,
} from './types';

export const authReducer = (state = AuthInitialState, action) => {
  const type = action.type;
  const response = action.payload;
  switch (type) {
    case USER_DETAIL_SUCCESS:
      return {
        ...state,
        error: '',
        userDetails: response,
        isLoading: false,
      };
    case USER_DETAIL_FAILURE:
      return {
        ...state,
        isLoading: false,
        userDetailError: response,
        userDetails: {},
      };
    case UPDATE_USER_DETAIL_SUCCESS:
      return {
        ...state,
        error: '',
        updatedUserDetails: response,
        isLoading: false,
      };
    case UPDATE_USER_DETAIL_FAILURE:
      return {
        ...state,
        isLoading: false,
        updateUserDetailError: response,
        updatedUserDetails: {},
      };
    default: {
      return state;
    }
  }
};
