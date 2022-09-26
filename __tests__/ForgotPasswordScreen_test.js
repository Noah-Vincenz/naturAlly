import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import {Provider} from 'react-redux';
import {store} from '../src/main/store';
import { ForgotPasswordScreen } from '../src/main/scenes/landing/ForgotPasswordScreen';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

test('renders correctly', () => {
  const NewPassword = renderer
    .create(
      <Provider store={store}>
        <ForgotPasswordScreen />
      </Provider>,
    )
    .toJSON();
  expect(NewPassword).toMatchSnapshot();
});
