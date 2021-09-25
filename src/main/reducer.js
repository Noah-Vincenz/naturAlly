export const reducer = (prevState, action) => {
    switch (action.type) {
      case 'RESTORE_MANAGEMENTTOKEN':
        return {
          ...prevState,
          managementToken: action.managementToken,
        };
      case 'RESTORE_USERTOKEN':
        return {
          ...prevState,
          userToken: action.userToken,
          isLoading: false,
        };      
      case 'SIGN_IN_USER':
        return {
          ...prevState,
          userToken: action.userToken,
          isSignout: false,
          isLoading: false
        };
      case 'SIGN_OUT_MANAGEMENT':
        return {
          ...prevState,
          isSignout: true,
          managementToken: null
        };
      case 'SIGN_OUT_USER':
        return {
          ...prevState,
          isSignout: true,
          userToken: null
        };
      case 'LOADING':
        return {
          ...prevState,
          isLoading: true,
        };
      case 'NOT_LOADING':
        return {
          ...prevState,
          isLoading: false,
        };
    }
};

export const initialState = {
    isLoading: true,
    isSignout: false,
    managementToken: null,
    userToken: null
};