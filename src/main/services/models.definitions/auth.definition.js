export interface UserLoginModel {
  email: String;
  password: String;
}
export interface UserSignupModel {
  email: String;
  password: String;
  phoneNumber: String;
  firstName: String;
  lastName: String;
}
export interface OtpVerifyModel {
  email: String;
  otpCode: Number;
}
export interface ResendOtpModel {
  email: String;
}

export interface OptionsModel {
  success: Function;
  error: Function;
}