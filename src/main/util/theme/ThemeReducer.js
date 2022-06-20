import { DarkTheme, LightTheme } from "./Themes";
import { SWITCH_THEME, CHANGE_COLOR } from "./ThemeAction";

export const ThemeReducer = (state = initialState, action) => {
  switch (action.type) {
    case SWITCH_THEME:      
      return {
        ...state,
        theme: action.theme,
      };
    case CHANGE_COLOR:      
      return {
        ...state,
        color: action.color
      };
    default:
      return state 
  }
};

export const initialState = {
  theme: DarkTheme,
  color: DarkTheme.PRIMARY_GREEN
};

