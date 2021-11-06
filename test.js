import React from "react";
import { Provider } from "react-redux";
import { createStore, applyMiddleware, combineReducers } from "redux";
import thunk from "redux-thunk";
import { ThemeReducer } from "./src/main/util/reducer/ThemeReducer";

import App from "./App";

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in the Expo client or in a native build,
// the environment is set up appropriately
//registerRootComponent(index);

const store = createStore(
  combineReducers({ ThemeReducer }),
  applyMiddleware(thunk)
);

export default Test = () => {
  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
};
