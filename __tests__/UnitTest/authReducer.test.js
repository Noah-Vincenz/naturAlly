import {reducer} from '../../src/main/reducer';
import {authReducer} from '../../src/main/state/auth/reducer';
import {
  BIOMETRIC_TYPE,
  FORGOT_PASSWORD_SUCCESS,
  LOADING,
  LOGIN_SUCCESS,
  OTP_VERIFY_FAILURE,
  OTP_VERIFY_SUCCESS,
  RESEND_OTP_FAILURE,
  RESEND_OTP_SUCCESS,
  RESET_PASSWORD_SUCCESS,
  SIGN_UP_FAILURE,
  SIGN_UP_SUCCESS,
  UPDATE_USERDATA,
} from '../../src/main/state/auth/types';

it('check signup should true', () => {
  const previousState = {
    isSignup: true,
  };

  const state = authReducer(previousState, {type: SIGN_UP_SUCCESS});

  expect(state.isSignup).toBe(true);
});

it('check login should true', () => {
  const previousState = {
    isLogin: true,
  };

  const state = authReducer(previousState, {type: LOGIN_SUCCESS, payload: ''});

  expect(state.isLogin).toBe(true);
});

it('check signup should false', () => {
  const previousState = {
    isSignup: false,
  };

  const state = authReducer(previousState, {type: SIGN_UP_FAILURE});

  expect(state.isSignup).toBeFalsy();
});

const forgotResponse = {
  message: 'Check your email for otp',
  data: {},
};

it('check forgot password data', () => {
  const previousState = {
    forgotPasswordData: '',
  };

  const state = authReducer(previousState, {
    type: FORGOT_PASSWORD_SUCCESS,
    payload: forgotResponse,
  });

  expect(state.forgotPasswordData).toBe(forgotResponse);
});

it('check otp verify true', () => {
  const previousState = {
    isVerify: true,
  };

  const state = authReducer(previousState, {
    type: OTP_VERIFY_SUCCESS,
    payload: '',
  });

  expect(state.isVerify).toBe(true);
});

it('check otp verify false', () => {
  const previousState = {
    isVerify: false,
  };

  const state = authReducer(previousState, {
    type: OTP_VERIFY_FAILURE,
    payload: '',
  });

  expect(state.isVerify).toBe(false);
});

it('check resend otp true', () => {
  const previousState = {
    isResendOtp: true,
  };

  const state = authReducer(previousState, {
    type: RESEND_OTP_SUCCESS,
    payload: '',
  });

  expect(state.isResendOtp).toBe(true);
});

it('check biometricType', () => {
  const previousState = {
    biometricType: true,
  };

  const state = authReducer(previousState, {
    type: BIOMETRIC_TYPE,
    biometricType: 'FaceID',
  });

  expect(state.biometricType).toBe('FaceID');
});

it('check update user data', () => {
  const previousState = {
    userToken: false,
  };

  const state = authReducer(previousState, {
    type: UPDATE_USERDATA,
    User_data: '',
  });

  expect(state.userToken).toBe('');
});

it('check update user data', () => {
  const previousState = {
    isLoading: true,
  };

  const state = authReducer(previousState, {
    type: LOADING,
  });

  expect(state.isLoading).toBe(true);
});

it('check resend otp false', () => {
  const previousState = {
    isResendOtp: false,
  };

  const state = authReducer(previousState, {
    type: RESEND_OTP_FAILURE,
    payload: '',
  });

  expect(state.isResendOtp).toBe(false);
});
