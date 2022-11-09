import {RECIPIENT_DATA_SUCCESS, RECIPIENT_DATA_FAILURE} from './types';

export const saveRecipientData = (params, callback) => {
  return dispatch => {
    if (callback) {
      callback(true);
    }
    dispatch({type: RECIPIENT_DATA_SUCCESS, payload: params});
  };
};

