export const SWITCH_THEME = "SWITCH_THEME";

export const changeTheme = (theme) => {
    return {
        type: SWITCH_THEME,
        payload: theme
    }
}

