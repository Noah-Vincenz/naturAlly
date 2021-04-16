export const accountsReducer = (prevState, action) => {
    switch (action.type) {
      case 'LOAD_ACCESSES':
        return {
          ...prevState,
          bankAccesses: action.listOfAccesses,
          isLoading: false,
          isRefreshing: false
        };
      case 'REFRESH':
        return {
          ...prevState,
          isRefreshing: true
        };
    }
};

export const initialState = {
    bankAccesses: [],
    isLoading: true,
    isRefreshing: false,
    accounts: [],
};