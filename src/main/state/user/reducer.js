import {UserInitialState} from '../home/state';
import {
  USER_DETAIL_FAILURE,
  USER_DETAIL_SUCCESS,
  USER_RISK_PROFILE_FETCH_FAILURE,
  USER_RISK_PROFILE_FETCH_SUCCESS,
  USER_SUSTAINABILITY_PROFILE_FETCH_FAILURE,
  USER_SUSTAINABILITY_PROFILE_FETCH_SUCCESS,
} from './types';

export const userReducer = (state = UserInitialState, action) => {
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
        error: response,
        userDetails: {},
      };
    case USER_RISK_PROFILE_FETCH_SUCCESS:
      return {
        ...state,
        isLoading: false,
        error: '',
        userDataResponse: response,
      };
    case USER_RISK_PROFILE_FETCH_FAILURE:
      return {
        ...state,
        isLoading: false,
        error: response,
        userDataResponse: {},
      };
    case USER_SUSTAINABILITY_PROFILE_FETCH_SUCCESS:
      return {
        ...state,
        isLoading: false,
        error: '',
        userDataResponse: response,
      };
    case USER_SUSTAINABILITY_PROFILE_FETCH_FAILURE:
      return {
        ...state,
        isLoading: false,
        error: response,
        userDataResponse: {},
      };
    default:
      return state;
  }
};
