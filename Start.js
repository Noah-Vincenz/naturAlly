import React from "react";
import { Provider } from "react-redux";
import { createStore, applyMiddleware, combineReducers, compose } from "redux";
import { composeWithDevTools } from 'remote-redux-devtools';
import thunk from "redux-thunk";
//import { ThemeReducer } from "./src/main/util/theme/ThemeReducer";
import {ThemeReducer} from "./utils/theme/ThemeReducer";

import App from "./App";
import { HomeNavStack } from "./src/main/scenes/home/HomeNavStack";
import { NavigationContainer } from "@react-navigation/native";


// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in the Expo client or in a native build,
// the environment is set up appropriately
//registerRootComponent(index);

// const store = createStore(
//   combineReducers({ ThemeReducer }),
//   applyMiddleware(thunk)
// );

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const store = createStore(
  ThemeReducer,
  composeEnhancers(applyMiddleware(thunk),
// other store enhancers if any
));
//const store = createStore(ThemeReducer)


export default Start = () => {
  return (
    <Provider store={store}>
      <App/>   
    </Provider>
  );
};







// import React from "react";
// import { Provider } from "react-redux";
// import { createStore, applyMiddleware, combineReducers } from "redux";
// import thunk from "redux-thunk";
// //import { ThemeReducer } from "./src/main/util/theme/ThemeReducer";
// import {ThemeReducer} from "./utils/theme/ThemeReducer";

// import App from "./App";
// import { HomeNavStack } from "./src/main/scenes/home/HomeNavStack";
// import { NavigationContainer } from "@react-navigation/native";

// // registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// // It also ensures that whether you load the app in the Expo client or in a native build,
// // the environment is set up appropriately
// //registerRootComponent(index);

// // const store = createStore(
// //   combineReducers({ ThemeReducer }),
// //   applyMiddleware(thunk)
// // );

// const store = createStore(ThemeReducer)


// export default Start = () => {
//   return (
//     <Provider store={store}>
//       <App/>   
//     </Provider>
//   );
// };
