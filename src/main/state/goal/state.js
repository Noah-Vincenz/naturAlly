interface GoalState {
    isLoading: true,
    error: String,
    goalNetIncome: Number,
  }
  
  const GoalInitialState: GoalState = {
    isLoading: true,
    error: '',
    goalNetIncome: 3600,
  };
  
  export { GoalInitialState };
  