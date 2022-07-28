export const RESTORE_MANAGEMENTTOKEN = "RESTORE_MANAGEMENTTOKEN"
export const RESTORE_USERTOKEN = "RESTORE_USERTOKEN"
export const UPDATE_USERDATA = "UPDATE_USERDATA"
export const SIGN_IN_USER = "SIGN_IN_USER"
export const SIGN_OUT_MANAGEMENT = "SIGN_OUT_MANAGEMENT"
export const SIGN_OUT_USER = "SIGN_OUT_USER"
export const LOADING = "LOADING"
export const NOT_LOADING = "NOT_LOADING"
export const BIOMETRIC_TYPE = "BIOMETRIC_TYPE"

export const restoreManagement = (managementToken) => {
    return (dispatch) => {
        dispatch({
            type: RESTORE_MANAGEMENTTOKEN,
            managementToken: managementToken,
        });
    };
}

export const restoreUsertoken = (User_data) => {
    return (dispatch) => {
        dispatch({
            type: RESTORE_USERTOKEN,
            User_data: User_data,
        });
    };
}
export const getBiometrictype = (biometricType) => {
    console.log('');
    return (dispatch) => {
        dispatch({
            type: BIOMETRIC_TYPE,
            biometricType: biometricType,
        });
    };
}

export const signInUser = (User_data) => {
    console.log('djdusduiuds',User_data);
    return (dispatch) => {
        dispatch({
            type: SIGN_IN_USER,
            User_data: User_data,
        });
    };
}
export const updateUser = (User_data) => {
    return (dispatch) => {
        dispatch({
            type: UPDATE_USERDATA,
            User_data: User_data,
        });
    };
}
export const signOutManagement = () => {
    return (dispatch) => {
        dispatch({
            type: SIGN_OUT_MANAGEMENT,
        });
    };
}
export const signOutUser = () => {
    return (dispatch) => {
        dispatch({
            type: SIGN_OUT_USER,
        });
    };
}
export const loadingFunc = () => {
    return (dispatch) => {
        dispatch({
            type: LOADING,
        });
    };
}
export const notLoading = () => {
    return (dispatch) => {
        dispatch({
            type: NOT_LOADING,
        });
    };
}