import { combineReducers } from 'redux';
import {authReducer} from '../state/auth/reducer';
import { ThemeReducer } from '../state/theme/reducer';

const rootReducers = combineReducers({
  authReducer: authReducer,
  ThemeReducer: ThemeReducer
});

export default rootReducers;