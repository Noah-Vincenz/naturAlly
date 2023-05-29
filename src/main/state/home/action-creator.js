import {
  myFamilyProfileDetails,
  naturallyPointsData,
  updateUserRegistrationDetails,
  deleteUserModule,
} from '../../services';
import {
  MY_FAMILY_DETAIL_FAILURE,
  MY_FAMILY_DETAIL_SUCCESS,
  NATURALLY_POINTS_FAILURE,
  NATURALLY_POINTS_SUCCESS,
  UPDATE_USER_DETAIL_FAILURE,
  UPDATE_USER_DETAIL_SUCCESS,
  DELETE_USER_SUCESS,
  DELETE_USER_FAILURE,
} from './types';
import {getUserDetailAction} from '../user/action-creator';

export const updateUserDetailAction = (params, callback) => {
  console.log(params, 'paramsparams');

  return dispatch => {
    updateUserRegistrationDetails(params, {
      success: async result => {
        if (callback) {
          callback(result);
        }
        console.log('paramsda', params);
        console.log('resultupdateda', result);
        dispatch(
          getUserDetailAction({}, result => {
            console.log('useeffecthomeresultdispa', result.data);
            if (result && result.data) {
              console.log('useeffecthomeresudis', result.data);

              saveUserDetail(result.data);
            }
          }),
        );

        dispatch({type: UPDATE_USER_DETAIL_SUCCESS, payload: result});
      },
      error: error => {
        console.log(error, 'updateUserDetailActionerr');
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

export const deleteUserAction = (params, callback) => {
  return dispatch => {
    deleteUserModule(params, {
      success: async result => {
        if (callback) {
          callback(result);
        }
        dispatch({type: DELETE_USER_SUCESS, payload: result});
      },
      error: error => {
        console.log('Action Creator error', error);
        dispatch({
          type: DELETE_USER_FAILURE,
          payload: error.message
            ? {message: error.message}
            : {message: 'error user detail'},
        });
      },
      showLoading: true,
    });
  };
};

export const myFamilyProfileDetailsAction = (params, callback) => {
  return dispatch => {
    myFamilyProfileDetails(params, {
      success: async result => {
        if (callback) {
          callback(result);
        }

        dispatch({type: MY_FAMILY_DETAIL_SUCCESS, payload: result});
      },
      error: error => {
        if (callback) {
          error.type = 'error';
          callback(error);
        }
        dispatch({
          type: MY_FAMILY_DETAIL_FAILURE,
          payload: error.message
            ? {message: error.message, status: error.status}
            : {message: 'error my family detail'},
        });
      },
      showLoading: true,
    });
  };
};

export const naturallyPointsAction = (params, callback) => {
  return dispatch => {
    naturallyPointsData(params, {
      success: async result => {
        if (callback) {
          callback(result);
        }

        dispatch({type: NATURALLY_POINTS_SUCCESS, payload: result});
      },
      error: error => {
        if (callback) {
          error.type = 'error';
          callback(error);
        }
        dispatch({
          type: NATURALLY_POINTS_FAILURE,
          payload: error.message
            ? {message: error.message, status: error.status}
            : {message: 'error my family detail'},
        });
      },
      showLoading: true,
    });
  };
};
