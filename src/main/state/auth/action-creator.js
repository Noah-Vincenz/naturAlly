import AsyncStorage from '@react-native-async-storage/async-storage';
// import {
//   createMobileDeviceRequest,
//   getCheckPhoneVerificationStatusRequest,
//   getMobileDeviceRequest,
//   loginRequest,
//   mobileAppLoginRequest,
//   mobileAppLogoutRequest,
//   mobileConnectRequestRequest,
//   mobileDisConnectRequestRequest,
//   postPhoneVerificationStatusRequest,
//   resetPasswordRequest,
//   updateMobileDeviceRequest,
//   updatePhoneVerificationStatusRequest,
// } from '../../services';

import {
  signupRequest,
  otpVerifyRequest,
  resendOtpRequest,
  loginRequest,
} from '../../services';
import {
  RESTORE_MANAGEMENTTOKEN,
  RESTORE_USERTOKEN,
  SIGN_IN_USER,
  SIGN_OUT_MANAGEMENT,
  SIGN_OUT_USER,
  LOADING,
  NOT_LOADING,
  UPDATE_USERDATA,
  BIOMETRIC_TYPE,
  SIGN_UP_FAILURE,
  SIGN_UP_SUCCESS,
  OTP_VERIFY_FAILURE,
  OTP_VERIFY_SUCCESS,
  RESEND_OTP_SUCCESS,
  RESEND_OTP_FAILURE,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
} from './types';

export const signUp = (params, callback) => {
  return dispatch => {
    signupRequest(params, {
      success: async result => {
        // .. set user data
        if (callback) {
          callback(result);
        }

        dispatch({type: SIGN_UP_SUCCESS, payload: result});
      },
      error: error => {
        dispatch({
          type: SIGN_UP_FAILURE,
          payload: error.data
            ? {message: error.data.message, status: error.status}
            : {message: 'cannot_SIGNUP'},
        });
      },
      showLoading: true,
    });
  };
};
export const login = (params, callback) => {
  return dispatch => {
    loginRequest(params, {
      success: async result => {
        // .. set user data
        if (callback) {
          callback(result);
        }

        dispatch({type: LOGIN_SUCCESS, payload: result});
      },
      error: error => {
        dispatch({
          type: LOGIN_FAILURE,
          payload: error.data
            ? {message: error.data.message, status: error.status}
            : {message: 'cannot_LOGIN'},
        });
      },
      showLoading: true,
    });
  };
};

export const verifyOTP = (params, callback) => {
  return dispatch => {
    otpVerifyRequest(params, {
      success: async result => {
        if (callback) {
          callback(result);
        }

        dispatch({type: OTP_VERIFY_SUCCESS, payload: result});
      },
      error: error => {
        dispatch({
          type: OTP_VERIFY_FAILURE,
          payload: error.data
            ? {message: error.data.message, status: error.status}
            : {message: 'cannot_VERIFY'},
        });
      },
      showLoading: true,
    });
  };
};

export const resendOTP = (params, callback) => {
  return dispatch => {
    console.log('dispatch', dispatch);
    resendOtpRequest(params, {
      success: async result => {
        if (callback) {
          callback(result);
        }

        dispatch({type: RESEND_OTP_SUCCESS, payload: result});
      },
      error: error => {
        dispatch({
          type: RESEND_OTP_FAILURE,
          payload: error.data
            ? {message: error.data.message, status: error.status}
            : {message: 'cannot_RESEND'},
        });
      },
      showLoading: true,
    });
  };
};

export const restoreManagement = managementToken => {
  return dispatch => {
    dispatch({
      type: RESTORE_MANAGEMENTTOKEN,
      managementToken: managementToken,
    });
  };
};

export const restoreUsertoken = User_data => {
  return dispatch => {
    dispatch({
      type: RESTORE_USERTOKEN,
      User_data: User_data,
    });
  };
};
export const getBiometrictype = biometricType => {
  console.log('');
  return dispatch => {
    dispatch({
      type: BIOMETRIC_TYPE,
      biometricType: biometricType,
    });
  };
};

export const signInUser = User_data => {
  console.log('djdusduiuds', User_data);
  return dispatch => {
    dispatch({
      type: SIGN_IN_USER,
      User_data: User_data,
    });
  };
};
export const updateUser = User_data => {
  return dispatch => {
    dispatch({
      type: UPDATE_USERDATA,
      User_data: User_data,
    });
  };
};
export const signOutManagement = () => {
  return dispatch => {
    dispatch({
      type: SIGN_OUT_MANAGEMENT,
    });
  };
};
export const signOutUser = () => {
  return dispatch => {
    dispatch({
      type: SIGN_OUT_USER,
    });
  };
};
export const loadingFunc = () => {
  return dispatch => {
    dispatch({
      type: LOADING,
    });
  };
};
export const notLoading = () => {
  return dispatch => {
    dispatch({
      type: NOT_LOADING,
    });
  };
};
