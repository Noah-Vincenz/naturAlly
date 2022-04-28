import { DarkTheme, LightTheme } from './Themes';
import { SWITCH_THEME } from './ThemeAction'

const initialState = {
    theme: DarkTheme
}

export const ThemeReducer = (state = initialState, action) => {
    switch (action.type) {
        case SWITCH_THEME:
            return {
                theme: action.payload
            }
        default:
            return state
    }
}

