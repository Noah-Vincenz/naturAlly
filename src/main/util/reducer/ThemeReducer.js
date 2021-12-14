import { DarkTheme, LightTheme } from "../theme/Themes";
import { SWITCH_THEME } from "../theme/ThemeAction";

export const ThemeReducer = (state = initialState, action) => {
  switch (action.type) {
    case SWITCH_THEME:      
      return {
        theme: action.theme,
      };
    default:
      return state
     
  }
};

export const initialState = {
  theme: DarkTheme,
};
