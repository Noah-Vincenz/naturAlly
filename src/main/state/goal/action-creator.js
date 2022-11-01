import {GOAL_NET_INCOME_SUCCESS} from './types';

export const getGoalNetIncome = (params, callback) => {
  return dispatch => {
    if (callback) {
      callback(true);
    }
    dispatch({type: GOAL_NET_INCOME_SUCCESS, payload: params});
  };
};
