interface HomeState {
    isLoading: true,
    error: String,
    updatedUserDetails: String,
    myFamilyDetails: Object,
  }
  
  const HomeInitialState: HomeState = {
    isLoading: true,
    error: '',
    updatedUserDetails: {},
    myFamilyDetails: {},
  };
  
  export { HomeInitialState };
  