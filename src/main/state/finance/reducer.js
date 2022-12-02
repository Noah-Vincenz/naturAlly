import {FinanceInitialState} from './state';
import {
  RECIPIENT_DATA_SUCCESS,
  RECIPIENT_DATA_FAILURE,
  FROM_ACCOUNT_DATA_SUCCESS,
  FROM_ACCOUNT_DATA_FAILURE,
} from './types';

export const financeReducer = (state = FinanceInitialState, action) => {
  console.log('action', action)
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
        recipientData: [],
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
        fromAccountData: [],
      };
    default: {
      return state;
    }
  }
};
