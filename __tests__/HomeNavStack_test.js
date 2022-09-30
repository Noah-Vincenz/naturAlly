import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import { HomeNavStack } from '../src/main/scenes/home/HomeNavStack';
import { Provider } from 'react-redux';
import { store } from '../src/main/store';
import { NavigationContainer } from '@react-navigation/native';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: key => key })
}));

jest.mock('redux-persist', () => {
  const real = jest.requireActual('redux-persist');
  return {
    ...real,
    persistReducer: jest
      .fn()
      .mockImplementation((config, reducers) => reducers),
  };
});

// jest.mock('@react-navigation/native', () => ({
//   useFocusEffect: jest.fn(),
// }));
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');
const mockNavigation = jest.fn();
jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useNavigation: () => {
    return mockNavigation;
  },
}));

test('renders correctly', () => {
  const home = renderer
    .create(
      <Provider store={store}>
        <NavigationContainer>
          <HomeNavStack />
        </NavigationContainer>
      </Provider>,
    )
    .toJSON();
  expect(home).toMatchSnapshot();
});
