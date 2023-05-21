interface UserState {
  isLoading: true;
  error: String;
  userDataResponse: Object;
}

const UserInitialState: UserState = {
  isLoading: true,
  error: '',
  userDataResponse: {},
};

export {UserInitialState};
