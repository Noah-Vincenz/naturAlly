import {
  accountAuthRequest,
  addUserRequest,
  getAccountTransactionRequest,
  getAllAccountsRequest,
  getAllConsentsRequest,
  getConsentRequest,
  getOneAccountRequest,
  institutionsRequest,
  oneInstitutionsRequest,
} from '../../services/models/finance.model';
import {
  RECIPIENT_DATA_SUCCESS,
  FROM_ACCOUNT_DATA_SUCCESS,
  GET_INSTITUTIONS_DATA_SUCCESS,
  GET_INSTITUTIONS_DATA_FAILURE,
  GET_ONE_INSTITUTION_DATA_SUCCESS,
  GET_ONE_INSTITUTION_DATA_FAILURE,
  GET_ALL_CONSENTS_DATA_FAILURE,
  GET_ALL_CONSENTS_DATA_SUCCESS,
  GET_ALL_ACCOUNTS_DATA_SUCCESS,
  GET_ALL_ACCOUNTS_DATA_FAILURE,
  GET_CONSENTS_DATA_SUCCESS,
  GET_CONSENTS_DATA_FAILURE,
  ADD_USER_ACCOUNT_DATA_SUCCESS,
  ADD_USER_ACCOUNT_DATA_FAILURE,
  ACCOUNT_AUTH_DATA_SUCCESS,
  ACCOUNT_AUTH_DATA_FAILURE,
  GET_ONE_ACCOUNTS_DATA_FAILURE,
  GET_ONE_ACCOUNTS_DATA_SUCCESS,
  ACCOUNT_TRANSACTION_DATA_SUCCESS,
  ACCOUNT_TRANSACTION_DATA_FAILURE,
} from './types';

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

export const getInstitutionsData = callback => {
  return dispatch => {
    institutionsRequest({
      success: async result => {
        if (callback) {
          callback(result);
        }

        dispatch({type: GET_INSTITUTIONS_DATA_SUCCESS});
      },
      error: error => {
        if (callback) {
          callback(error);
        }
        dispatch({
          type: GET_INSTITUTIONS_DATA_FAILURE,
          payload: error.data
            ? {message: error.data.message, status: error.status}
            : {message: 'cannot_Institution'},
        });
      },
      showLoading: true,
    });
  };
};

export const addAccountUserData = (params, callback) => {
  return dispatch => {
    addUserRequest(params, {
      success: async result => {
        if (callback) {
          callback(result);
        }

        dispatch({type: ADD_USER_ACCOUNT_DATA_SUCCESS});
      },
      error: error => {
        if (callback) {
          callback(error);
        }
        dispatch({
          type: ADD_USER_ACCOUNT_DATA_FAILURE,
          payload: error.data
            ? {message: error.data.message, status: error.status}
            : {message: 'cannot_add_account'},
        });
      },
      showLoading: true,
    });
  };
};

export const financeAccountAuthRequest = (params, callback) => {
  return dispatch => {
    accountAuthRequest(params, {
      success: async result => {
        if (callback) {
          callback(result);
        }

        dispatch({type: ACCOUNT_AUTH_DATA_SUCCESS});
      },
      error: error => {
        if (callback) {
          callback(error);
        }
        dispatch({
          type: ACCOUNT_AUTH_DATA_FAILURE,
          payload: error.data
            ? {message: error.data.message, status: error.status}
            : {message: 'cannot_add_account'},
        });
      },
      showLoading: true,
    });
  };
};

export const getOneInstitutionData = (institutionId, callback) => {
  return dispatch => {
    oneInstitutionsRequest(institutionId, {
      success: async result => {
        if (callback) {
          callback(result);
        }

        dispatch({type: GET_ONE_INSTITUTION_DATA_SUCCESS});
      },
      error: error => {
        if (callback) {
          callback(error);
        }
        dispatch({
          type: GET_ONE_INSTITUTION_DATA_FAILURE,
          payload: error.data
            ? {message: error.data.message, status: error.status}
            : {message: 'cannot_One_Institution'},
        });
      },
      showLoading: true,
    });
  };
};

export const getAllConsentsData = callback => {
  return dispatch => {
    getAllConsentsRequest({
      success: async result => {
        if (callback) {
          callback(result);
        }

        dispatch({type: GET_ALL_CONSENTS_DATA_SUCCESS});
      },
      error: (error, status) => {
        if (callback) {
          callback(error, status);
        }
        dispatch({
          type: GET_ALL_CONSENTS_DATA_FAILURE,
          payload: error.data
            ? {message: error.data.message, status: error.status}
            : {message: 'cannot_ALL_CONSENTS'},
        });
      },
      showLoading: true,
    });
  };
};

export const getConsentData = (consentId, callback) => {
  return dispatch => {
    getConsentRequest(consentId, {
      success: async result => {
        if (callback) {
          callback(result);
        }

        dispatch({type: GET_CONSENTS_DATA_SUCCESS});
      },
      error: error => {
        if (callback) {
          callback(error);
        }
        dispatch({
          type: GET_CONSENTS_DATA_FAILURE,
          payload: error.data
            ? {message: error.data.message, status: error.status}
            : {message: 'cannot_ONE_CONSENT'},
        });
      },
      showLoading: true,
    });
  };
};

export const getAllAccountsData = (params, callback) => {
  return dispatch => {
    getAllAccountsRequest(params, {
      success: async result => {
        if (callback) {
          callback(result);
        }

        dispatch({type: GET_ALL_ACCOUNTS_DATA_SUCCESS});
      },
      error: error => {
        if (callback) {
          callback(error);
        }
        dispatch({
          type: GET_ALL_ACCOUNTS_DATA_FAILURE,
          payload: error.data
            ? {message: error.data.message, status: error.status}
            : {message: 'cannot_ALL_ACCOUNT'},
        });
      },
      showLoading: true,
    });
  };
};

export const getOneAccountsData = (params, callback) => {
  return dispatch => {
    getOneAccountRequest(params, {
      success: async result => {
        if (callback) {
          callback(result);
        }

        dispatch({type: GET_ONE_ACCOUNTS_DATA_SUCCESS});
      },
      error: error => {
        if (callback) {
          callback(error);
        }
        dispatch({
          type: GET_ONE_ACCOUNTS_DATA_FAILURE,
          payload: error.data
            ? {message: error.data.message, status: error.status}
            : {message: 'cannot_ALL_ACCOUNT'},
        });
      },
      showLoading: true,
    });
  };
};

export const getTransactionData = (endpoint, consentId, callback) => {
  return dispatch => {
    getAccountTransactionRequest(endpoint, consentId, {
      success: async result => {
        if (callback) {
          callback(result);
        }

        dispatch({type: ACCOUNT_TRANSACTION_DATA_SUCCESS});
      },
      error: error => {
        if (callback) {
          callback(error);
        }
        dispatch({
          type: ACCOUNT_TRANSACTION_DATA_FAILURE,
          payload: error.data
            ? {message: error.data.message, status: error.status}
            : {message: 'cannot_TRANSACTION'},
        });
      },
      showLoading: true,
    });
  };
};
