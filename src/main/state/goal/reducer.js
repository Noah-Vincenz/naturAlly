import {GoalInitialState} from './state';
import {GOAL_NET_INCOME_SUCCESS, GOAL_NET_INCOME_FAILURE} from './types';

export const goalReducer = (state = GoalInitialState, action) => {
  const type = action.type;
  const response = action.payload;
  switch (type) {
    case GOAL_NET_INCOME_SUCCESS:
      return {
        ...state,
        isLoading: false,
        goalNetIncome: response,
      };

    default: {
      return state;
    }
  }
};
