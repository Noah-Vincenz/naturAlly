import {ThemeInitialState} from './state';
import {CHANGE_COLOR, SWITCH_THEME} from './types';

export const ThemeReducer = (state = ThemeInitialState, action) => {
  const type = action.type;
  switch (type) {
    case SWITCH_THEME:
      return {
        ...state,
        theme: action.theme,
      };
    case CHANGE_COLOR:
      return {
        ...state,
        color: action.color,
      };
    default:
      return state;
  }
};
