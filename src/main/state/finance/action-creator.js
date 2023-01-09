import {
  accountAuthRequest,
  addUserRequest,
  getAccountTransactionsRequest,
  getAccountsRequest,
  getConsentsRequest,
  getConsentRequest,
  getAccountRequest,
  institutionsRequest,
  getInstitutionsRequest,
  deleteAccountRequest,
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
  DELETE_FINANCE_ACCOUNT_SUCCESS,
  DELETE_FINANCE_ACCOUNT_FAILURE,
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

export const createUserData = (params, callback) => {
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

export const deleteUserData = (id, callback) => {
  return dispatch => {
    deleteAccountRequest(id, {
      success: async result => {
        if (callback) {
          callback(result);
        }

        dispatch({type: DELETE_FINANCE_ACCOUNT_SUCCESS});
      },
      error: error => {
        if (callback) {
          callback(error);
        }
        dispatch({
          type: DELETE_FINANCE_ACCOUNT_FAILURE,
          payload: error.data
            ? {message: error.data.message, status: error.status}
            : {message: 'cannot_delete'},
        });
      },
      showLoading: true,
    });
  };
};

export const createAccountAuthRequest = (params, callback) => {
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

export const getInstitutionData = (institutionId, callback) => {
  return dispatch => {
    getInstitutionsRequest(institutionId, {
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

export const getConsentsData = callback => {
  return dispatch => {
    getConsentsRequest({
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

export const getAccountsData = (params, callback) => {
  return dispatch => {
    getAccountsRequest(params, {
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

export const getAccountData = (params, callback) => {
  return dispatch => {
    getAccountRequest(params, {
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

export const getTransactionsData = (endpoint, consentId, callback) => {
  return dispatch => {
    getAccountTransactionsRequest(endpoint, consentId, {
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
