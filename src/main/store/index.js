import AsyncStorage from '@react-native-async-storage/async-storage';
import rootReducers from '../reducers';
import {persistReducer, persistStore} from 'redux-persist';
import thunk from 'redux-thunk';
import hardSet from 'redux-persist/lib/stateReconciler/hardSet';
import {configureStore} from '@reduxjs/toolkit';
/**
 * Redux Setting
 */
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  stateReconciler: hardSet,
  timeout: null,
};

let middleware = [thunk];
// if (__DEV__) {
// middleware.push(logger);
// }

const persistedReducer = persistReducer(persistConfig, rootReducers);
// Automatically adds the thunk middleware and the Redux DevTools extension
const store = configureStore({
  // Automatically calls `combineReducers`
  reducer: persistedReducer,
  middleware: getDefaultMiddleware => [...getDefaultMiddleware()], // NOTE: https://redux-toolkit.js.org/usage/migrating-rtk-2#configurestoremiddleware-must-be-a-callback - moved thunk usage (line 17) away
});
const persistor = persistStore(store);

export {store, persistor};
