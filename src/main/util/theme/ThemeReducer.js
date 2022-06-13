import { DarkTheme, LightTheme } from "./Themes";
import { SWITCH_THEME } from "./ThemeAction";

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

// export const initialState = {
//   theme: LightTheme,
// };
