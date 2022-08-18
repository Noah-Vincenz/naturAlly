import {
    RESTORE_MANAGEMENTTOKEN,
    RESTORE_USERTOKEN,
    SIGN_IN_USER,
    SIGN_OUT_MANAGEMENT,
    SIGN_OUT_USER,
    LOADING,
    NOT_LOADING,
    UPDATE_USERDATA,
    BIOMETRIC_TYPE
} from "./userAction";

export const userReducer = (state = userState, action) => {
    switch (action.type) {
        case RESTORE_MANAGEMENTTOKEN:
            return {
                ...state,
                managementToken: action.managementToken,
            };
        case RESTORE_USERTOKEN:
            return {
                ...state,
                userToken: action.User_data,
                isLoading: false,
            };
        case BIOMETRIC_TYPE:
            return {
                ...state,
                biometricType: action.biometricType,
            };
        case UPDATE_USERDATA:
            return {
                ...state,
                userToken: action.User_data,
                isLoading: false,
            };
        case SIGN_IN_USER:
            return {
                ...state,
                userToken: action.userToken,
                isSignout: false,
                isLoading: false,
            };
        case SIGN_OUT_MANAGEMENT:
            return {
                ...state,
                isSignout: true,
                managementToken: null,
            };
        case SIGN_OUT_USER:
            return {
                ...state,
                isSignout: true,
                userToken: null,
            };
        case LOADING:
            return {
                ...state,
                isLoading: true,
            };
        case NOT_LOADING:
            return {
                ...state,
                isLoading: false,
            };
        default:
            {
                return state 
            };
    }
};

export const userState = {
    isLoading: true,
    isSignout: false,
    managementToken: null,
    userToken: null,
};
