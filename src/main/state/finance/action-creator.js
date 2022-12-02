import {RECIPIENT_DATA_SUCCESS, RECIPIENT_DATA_FAILURE, FROM_ACCOUNT_DATA_SUCCESS} from './types';

export const saveRecipientData = (params, callback) => {
  return dispatch => {
    if (callback) {
      callback(true);
    }
    dispatch({type: RECIPIENT_DATA_SUCCESS, payload: params});
  };
};

export const saveFromAccountData = (params, callback) => {
  return dispatch => {
    if (callback) {
      callback(true);
    }
    dispatch({type: FROM_ACCOUNT_DATA_SUCCESS, payload: params});
  };
};

