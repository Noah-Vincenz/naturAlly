import { combineReducers } from 'redux';
import {authReducer} from '../state/auth/reducer';
import { goalReducer } from '../state/goal/reducer';
import { homeReducer } from '../state/home/reducer';
import { ThemeReducer } from '../state/theme/reducer';


const rootReducers = combineReducers({
  authReducer: authReducer,
  ThemeReducer: ThemeReducer,
  homeReducer: homeReducer,
  goalReducer: goalReducer,
});

export default rootReducers;