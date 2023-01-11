import axios from '../../util/axios';
import {
  UserLoginModel,
  OptionsModel,
  UserSignupModel,
  OtpVerifyModel,
  ResendOtpModel,
} from '../models.definitions/auth.definition';

const { POST, GET, PATCH } = axios;

const loginRequest = (params: UserLoginModel, options: OptionsModel) => {
  POST('login', params, options);
};

const forgotPasswordRequest = (
  params: ResendOtpModel,
  options: OptionsModel,
) => {
  POST('forgotPassword', params, options);
};

const resetPasswordRequest = (
  params: UserLoginModel,
  options: OptionsModel,
) => {
  POST('resetPassword', params, options);
};

const signupRequest = (params: UserSignupModel, options: OptionsModel) => {
  POST('register', params, options);
};

const otpVerifyRequest = (params: OtpVerifyModel, options: OptionsModel) => {
  POST('otpVerification', params, options);
};

const resendOtpRequest = (params: ResendOtpModel, options: OptionsModel) => {
  POST('resendOtp', params, options);
};

export {
  loginRequest,
  signupRequest,
  otpVerifyRequest,
  resendOtpRequest,
  forgotPasswordRequest,
  resetPasswordRequest,
};
