interface HomeState {
    isLoading: true,
    error: String,
    updatedUserDetails: String,
    myFamilyDetails: Object,
    naturallyPointsData: Object,
  }
  
  const HomeInitialState: HomeState = {
    isLoading: true,
    error: '',
    updatedUserDetails: {},
    myFamilyDetails: {},
    naturallyPointsData: {},
  };
  
  export { HomeInitialState };
  