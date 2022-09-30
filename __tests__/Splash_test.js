import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import { Splash } from '../src/main/scenes/Splash';
import { Provider } from 'react-redux';
import { store } from '../src/main/store';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

test('renders correctly', () => {
  const splashTest = renderer
    .create(
      <Provider store={store}>
        <Splash />
      </Provider>,
    )
    .toJSON();
  expect(splashTest).toMatchSnapshot();
});
