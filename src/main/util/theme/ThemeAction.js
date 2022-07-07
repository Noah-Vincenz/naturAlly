export const SWITCH_THEME = "SWITCH_THEME";
export const CHANGE_COLOR = "CHANGE_COLOR"

export const switchTheme = (theme) => {
  return (dispatch) => {
    dispatch({
      type: SWITCH_THEME,
      theme: theme,
    });
  };
};

export const changeColor = (color) => {
  return (dispatch) => {
    dispatch({
      type: CHANGE_COLOR,
      color: color
    })
  }
}

export const tokenget = (token)=>{
  return (dispatch) => {
    dispatch({
      type: "GET_TOKEN",
      userToken: token
    })
  }
}
