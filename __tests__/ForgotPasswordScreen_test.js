import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import {ForgotPasswordScreen} from '../src/main/scenes/landing/ForgotPasswordScreen';
import {Provider} from 'react-redux';
import {store} from '../src/main/store';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

test('renders correctly', () => {
  const forgotPassword = renderer
    .create(
      <Provider store={store}>
        <ForgotPasswordScreen />
      </Provider>,
    )
    .toJSON();
  expect(forgotPassword).toMatchSnapshot();
});
