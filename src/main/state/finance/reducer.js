import {FinanceInitialState} from './state';
import {
  RECIPIENT_DATA_SUCCESS,
  RECIPIENT_DATA_FAILURE,
  FROM_ACCOUNT_DATA_SUCCESS,
  FROM_ACCOUNT_DATA_FAILURE,
  GET_INSTITUTIONS_DATA_SUCCESS,
  GET_INSTITUTIONS_DATA_FAILURE,
  GET_ONE_INSTITUTION_DATA_SUCCESS,
  GET_ONE_INSTITUTION_DATA_FAILURE,
  GET_ALL_CONSENTS_DATA_SUCCESS,
  GET_ALL_CONSENTS_DATA_FAILURE,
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
  ACCOUNT_TRANSACTION_DATA_FAILURE,
  ACCOUNT_TRANSACTION_DATA_SUCCESS,
  DELETE_FINANCE_ACCOUNT_FAILURE,
  DELETE_FINANCE_ACCOUNT_SUCCESS,
} from './types';

export const financeReducer = (state = FinanceInitialState, action) => {
  const type = action.type;
  const response = action.payload;
  switch (type) {
    case RECIPIENT_DATA_SUCCESS:
      return {
        ...state,
        error: '',
        recipientData: action.payload,
        isLoading: false,
      };
    case RECIPIENT_DATA_FAILURE:
      return {
        ...state,
        isLoading: false,
        recipientData: {},
      };
    case FROM_ACCOUNT_DATA_SUCCESS:
      return {
        ...state,
        error: '',
        fromAccountData: action.payload,
        isLoading: false,
      };
    case FROM_ACCOUNT_DATA_FAILURE:
      return {
        ...state,
        isLoading: false,
        fromAccountData: {},
      };
    case GET_INSTITUTIONS_DATA_SUCCESS:
      return {
        ...state,
        error: '',
        institutionsData: action.payload,
        isLoading: false,
      };
    case GET_INSTITUTIONS_DATA_FAILURE:
      return {
        ...state,
        isLoading: false,
        institutionsData: {},
      };
    case GET_ONE_INSTITUTION_DATA_SUCCESS:
      return {
        ...state,
        error: '',
        oneInstitutionData: action.payload,
        isLoading: false,
      };
    case GET_ONE_INSTITUTION_DATA_FAILURE:
      return {
        ...state,
        isLoading: false,
        oneInstitutionData: {},
      };
    case GET_ALL_CONSENTS_DATA_SUCCESS:
      return {
        ...state,
        error: '',
        allConsentsData: action.payload,
        isLoading: false,
      };
    case GET_ALL_CONSENTS_DATA_FAILURE:
      return {
        ...state,
        isLoading: false,
        allConsentsData: {},
      };
    case GET_CONSENTS_DATA_SUCCESS:
      return {
        ...state,
        error: '',
        consentData: action.payload,
        isLoading: false,
      };
    case GET_CONSENTS_DATA_FAILURE:
      return {
        ...state,
        isLoading: false,
        consentData: {},
      };
    case GET_ALL_ACCOUNTS_DATA_SUCCESS:
      return {
        ...state,
        error: '',
        allAccountsData: action.payload,
        isLoading: false,
      };
    case GET_ALL_ACCOUNTS_DATA_FAILURE:
      return {
        ...state,
        isLoading: false,
        allAccountsData: {},
      };
    case GET_ONE_ACCOUNTS_DATA_SUCCESS:
      return {
        ...state,
        error: '',
        oneAccountsData: action.payload,
        isLoading: false,
      };
    case GET_ONE_ACCOUNTS_DATA_FAILURE:
      return {
        ...state,
        isLoading: false,
        oneAccountsData: {},
      };
    case ADD_USER_ACCOUNT_DATA_SUCCESS:
      return {
        ...state,
        error: '',
        addAccountData: action.payload,
        isLoading: false,
      };
    case ADD_USER_ACCOUNT_DATA_FAILURE:
      return {
        ...state,
        isLoading: false,
        addAccountData: {},
      };
    case ACCOUNT_AUTH_DATA_SUCCESS:
      return {
        ...state,
        error: '',
        authAccountData: action.payload,
        isLoading: false,
      };
    case ACCOUNT_AUTH_DATA_FAILURE:
      return {
        ...state,
        isLoading: false,
        authAccountData: {},
      };
    case ACCOUNT_TRANSACTION_DATA_SUCCESS:
      return {
        ...state,
        error: '',
        transactionData: action.payload,
        isLoading: false,
      };
    case ACCOUNT_TRANSACTION_DATA_FAILURE:
      return {
        ...state,
        isLoading: false,
        transactionData: {},
      };
    case DELETE_FINANCE_ACCOUNT_SUCCESS:
      return {
        ...state,
        error: '',
        deleteAccountData: action.payload,
        isLoading: false,
      };
    case DELETE_FINANCE_ACCOUNT_FAILURE:
      return {
        ...state,
        isLoading: false,
        deleteAccountData: {},
      };
    default: {
      return state;
    }
  }
};
