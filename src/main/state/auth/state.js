interface AuthState {
  isLoading: true,
  isSignout: false,
  managementToken: String,
  userToken: String,
}

const AuthInitialState: AuthState = {
  isLoading: true,
  isSignout: false,
  managementToken: null,
  userToken: null,
};

export { AuthInitialState };
