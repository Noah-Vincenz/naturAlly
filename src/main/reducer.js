export const reducer = (prevState, action) => {
    switch (action.type) {
      case 'RESTORE_MANAGEMENTTOKEN':
        return {
          ...prevState,
          managementToken: action.managementToken,
          isLoading: false,
        };
      case 'RESTORE_USERTOKEN':
        return {
          ...prevState,
          userToken: action.userToken,
          isLoading: false,
        };
      case 'SIGN_IN_MANAGEMENT':
        return {
          ...prevState,
          managementToken: action.managementToken,
        };
      case 'SIGN_IN_USER':
        return {
          ...prevState,
          userToken: action.userToken,
          isSignout: false
        };
      case 'SIGN_OUT':
        return {
          ...prevState,
          isSignout: true,
          managementToken: null,
        };
    }
};

export const initialState = {
    isLoading: true,
    isSignout: false,
    managementToken: null,
    userToken: null
};