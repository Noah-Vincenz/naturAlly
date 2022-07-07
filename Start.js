import React from 'react';
import { Provider } from 'react-redux';
import { applyMiddleware, combineReducers, createStore } from 'redux';
import thunk from 'redux-thunk';
import App from './App';
import { ThemeReducer } from './src/main/util/theme/ThemeReducer';
import { userReducer } from './src/main/util/userReducerAction/userReducer';
import Icon from 'react-native-vector-icons/dist/FontAwesome';

Icon.loadFont();

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in the Expo client or in a native build,
// the environment is set up appropriately
//registerRootComponent(index);

const store = createStore(
  combineReducers({ ThemeReducer, userReducer }),
  applyMiddleware(thunk),
);

export default Start = () => {
  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
};
