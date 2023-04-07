import {AuthInitialState} from './state';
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
  SIGN_UP_SUCCESS,
  SIGN_UP_FAILURE,
  OTP_VERIFY_SUCCESS,
  OTP_VERIFY_FAILURE,
  RESEND_OTP_SUCCESS,
  RESEND_OTP_FAILURE,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  FORGOT_PW_SUCCESS,
  FORGOT_PW_FAILURE,
  RESET_PW_SUCCESS,
  RESET_PW_FAILURE,
  PAYMENT_FAILURE,
  PAYMENT_SUCCESS 
} from './types';

export const authReducer = (state = AuthInitialState, action) => {
  const type = action.type;
  const response = action.payload;
  switch (type) {
    case SIGN_UP_SUCCESS:
      return {
        ...state,
        error: '',
        isSignup: true,
        isLoading: false,
        loginUserData: response && response.user,
      };
    case SIGN_UP_FAILURE:
      return {
        ...state,
        isLoading: false,
        signupError: response,
        isSignup: false,
      };

      case PAYMENT_SUCCESS:
      return {
        ...state,
        error: '',
        isPayment: true,
        isLoading: false,
      };
    case PAYMENT_FAILURE:
      return {
        ...state,
        isLoading: false,
        paymentError: response,
        isPayment: false,
      };

    case LOGIN_SUCCESS:
      return {
        ...state,
        error: '',
        isLogin: true,
        isLoading: false,
        userToken: response.token,
        loginUserData: response && response.user,
      };
    case LOGIN_FAILURE:
      return {
        ...state,
        isLoading: false,
        loginError: response,
        isLogin: false,
      };
    case FORGOT_PW_SUCCESS:
      return {
        ...state,
        error: '',
        forgotPasswordData: response,
        isLoading: false,
      };
    case FORGOT_PW_FAILURE:
      return {
        ...state,
        isLoading: false,
        forgotError: response,
        forgotPasswordData: true,
      };
    case RESET_PW_SUCCESS:
      return {
        ...state,
        error: '',
        isForgotPassword: response,
        isLoading: false,
      };
    case RESET_PW_FAILURE:
      return {
        ...state,
        isLoading: false,
        resetError: response,
        isForgotPassword: false,
      };
    case OTP_VERIFY_SUCCESS:
      return {
        ...state,
        error: '',
        isVerify: true,
        isLoading: false,
        userToken: response.token,
      };
    case OTP_VERIFY_FAILURE:
      return {
        ...state,
        isLoading: false,
        otpError: response,
        isVerify: false,
      };
    case RESEND_OTP_SUCCESS:
      return {
        ...state,
        error: '',
        isResendOtp: true,
        isLoading: false,
      };
    case RESEND_OTP_FAILURE:
      return {
        ...state,
        isLoading: false,
        resendOtpError: response,
        isResendOtp: false,
      };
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
    // case CLEAR_AUTH_STATE: {
    //   return {
    //     ...state,
    //     isLoading: true,
    //     isSignout: false,
    //     managementToken: null,
    //     userToken: null,
    //   };
    // }
    default: {
      return state;
    }
  }
};
