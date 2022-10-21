import { combineReducers } from 'redux';
import {authReducer} from '../state/auth/reducer';
import { homeReducer } from '../state/home/reducer';
import { ThemeReducer } from '../state/theme/reducer';


const rootReducers = combineReducers({
  authReducer: authReducer,
  ThemeReducer: ThemeReducer,
  homeReducer: homeReducer,
});

export default rootReducers;