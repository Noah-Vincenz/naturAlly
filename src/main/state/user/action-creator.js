import {
  USER_RISK_PROFILE_FETCH_SUCCESS,
  USER_RISK_PROFILE_FETCH_FAILURE,
  USER_SUSTAINABILITY_PROFILE_FETCH_SUCCESS,
  USER_SUSTAINABILITY_PROFILE_FETCH_FAILURE, USER_DETAIL_FAILURE, USER_DETAIL_SUCCESS,
} from './types';
import {
  getUserDetails,
  getUserRiskProfileScore,
  getUserSustainabilityProfileScore,
  updateUserDetails,
} from '../../services/models/user.model';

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
            : {message: 'Failed to retrieve user details'},
        });
      },
      showLoading: true,
    });
  };
};

export const updateUserDetailsAction = (params, callback) => {
  return dispatch => {
    updateUserDetails(params, {
      success: async (data, status) => {
        if (callback) {
          callback(status);
        }
        dispatch({
          type: USER_DETAIL_SUCCESS,
          payload: 'User updated successfully',
        });
      },
      error: error => {
        dispatch({
          type: USER_DETAIL_FAILURE,
          payload: error.message
            ? {message: error.message}
            : {message: 'Failed to update user details'},
        });
      },
      showLoading: true,
    });
  };
};

export const getUserRiskProfileScoreDataAction = (params, callback) => {
  return dispatch => {
    getUserRiskProfileScore(params, {
      success: async result => {
        if (callback) {
          callback(result);
        }
        dispatch({type: USER_RISK_PROFILE_FETCH_SUCCESS});
      },
      error: error => {
        if (callback) {
          callback(error);
        }
        dispatch({
          type: USER_RISK_PROFILE_FETCH_FAILURE,
          payload: error.data
            ? {message: error.data.message, status: error.status}
            : {
                message: 'Failed to retrieve user risk profile score for user',
              },
        });
      },
      showLoading: true,
    });
  };
};

export const getUserSustainabilityProfileScoreDataAction = (
  params,
  callback,
) => {
  return dispatch => {
    getUserSustainabilityProfileScore(params, {
      success: async result => {
        if (callback) {
          callback(result);
        }
        dispatch({type: USER_SUSTAINABILITY_PROFILE_FETCH_SUCCESS});
      },
      error: error => {
        if (callback) {
          callback(error);
        }
        dispatch({
          type: USER_SUSTAINABILITY_PROFILE_FETCH_FAILURE,
          payload: error.data
            ? {message: error.data.message, status: error.status}
            : {
                message:
                  'Failed to retrieve user sustainability profile score for user',
              },
        });
      },
      showLoading: true,
    });
  };
};
