import {getUserDetails, updateUserDetails} from '../../services';
import {
  UPDATE_USER_DETAIL_FAILURE,
  UPDATE_USER_DETAIL_SUCCESS,
  USER_DETAIL_FAILURE,
  USER_DETAIL_SUCCESS,
} from './types';

export const getUserDetailAction = (params, callback) => {
  return dispatch => {
    getUserDetails(params, {
      success: async result => {
        if (callback) {
          callback(result);
        }

        dispatch({type: USER_DETAIL_SUCCESS, payload: result});
      },
      error: error => {
        dispatch({
          type: USER_DETAIL_FAILURE,
          payload: error.message
            ? {message: error.message}
            : {message: 'error user detail'},
        });
      },
      showLoading: true,
    });
  };
};

export const updateUserDetailAction = (params, callback) => {
  return dispatch => {
    updateUserDetails(params, {
      success: async result => {
        if (callback) {
          callback(result);
        }

        dispatch({type: UPDATE_USER_DETAIL_SUCCESS, payload: result});
      },
      error: error => {
        dispatch({
          type: UPDATE_USER_DETAIL_FAILURE,
          payload: error.message
            ? {message: error.message}
            : {message: 'error user detail'},
        });
      },
      showLoading: true,
    });
  };
};
