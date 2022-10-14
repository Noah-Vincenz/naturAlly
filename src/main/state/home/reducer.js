import {HomeInitialState} from './state';
import {
  UPDATE_USER_DETAIL_FAILURE,
  UPDATE_USER_DETAIL_SUCCESS,
  USER_DETAIL_FAILURE,
  USER_DETAIL_SUCCESS,
  MY_FAMILY_DETAIL_SUCCESS,
  MY_FAMILY_DETAIL_FAILURE,
} from './types';

export const homeReducer = (state = HomeInitialState, action) => {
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
    case MY_FAMILY_DETAIL_SUCCESS:
      return {
        ...state,
        error: '',
        myFamilyDetails: response,
        isLoading: false,
      };
    case MY_FAMILY_DETAIL_FAILURE:
      return {
        ...state,
        isLoading: false,
        myFamilyDetailsError: response,
        myFamilyDetails: {},
      };
    default: {
      return state;
    }
  }
};
