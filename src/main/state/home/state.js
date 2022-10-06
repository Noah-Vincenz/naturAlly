interface AuthState {
    isLoading: true,
    error: String,
    updatedUserDetails: String,
  }
  
  const AuthInitialState: AuthState = {
    isLoading: true,
    error: '',
    updatedUserDetails: {}
  };
  
  export { AuthInitialState };
  