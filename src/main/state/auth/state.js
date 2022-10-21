interface AuthState {
  isLoading: true,
  isSignout: false,
  managementToken: String,
  userToken: String,
  error: String,
  isSignup: false,
  isVerify: false,
  isResendOtp: false,
  isLogin: false,
  forgotPasswordData: Object,
  isForgotPassword: false,
}

const AuthInitialState: AuthState = {
  isLoading: true,
  isSignout: false,
  managementToken: null,
  userToken: null,
  error: '',
  isSignup: false,
  isVerify: false,
  isResendOtp: false,
  isLogin: false,
  forgotPasswordData: {},
  isForgotPassword: false,
};

export { AuthInitialState };
