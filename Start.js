import React from "react";
import { Provider } from "react-redux";
import { createStore, applyMiddleware, combineReducers } from "redux";
import thunk from "redux-thunk";
import { ThemeReducer } from "./src/main/util/theme/ThemeReducer";

import App from "./App";
import { HomeNavStack } from "./src/main/scenes/home/HomeNavStack";
import { NavigationContainer } from "@react-navigation/native";
import Icon from 'react-native-vector-icons/dist/FontAwesome';

Icon.loadFont();

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in the Expo client or in a native build,
// the environment is set up appropriately
//registerRootComponent(index);

const store = createStore(
  combineReducers({ ThemeReducer }),
  applyMiddleware(thunk)
);

export default Start = () => {
  return (
    <Provider store={store}>
      <App/>
      
    </Provider>
  );
};
