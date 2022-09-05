import React from 'react';
import { Provider } from 'react-redux';
import { applyMiddleware, combineReducers, createStore } from 'redux';
import thunk from 'redux-thunk';
import App from './App';
import { ThemeReducer } from './src/main/state/theme/reducer';
import { authReducer } from './src/main/state/auth/reducer';
import Icon from 'react-native-vector-icons/dist/FontAwesome';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor, store } from './src/main/store';

Icon.loadFont();

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in the Expo client or in a native build,
// the environment is set up appropriately
//registerRootComponent(index);

// const store = createStore(
//   combineReducers({ ThemeReducer, authReducer }),
//   applyMiddleware(thunk),
// );

export default Start = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
      <App />
      </PersistGate>
    </Provider>
  );
};
