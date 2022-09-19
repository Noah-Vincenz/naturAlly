import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import {NewPasswordScreen} from '../src/main/scenes/NewPassWord';
import {Provider} from 'react-redux';
import {store} from '../src/main/store';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

test('renders correctly', () => {
  const NewPassword = renderer
    .create(
      <Provider store={store}>
        <NewPasswordScreen />
      </Provider>,
    )
    .toJSON();
  expect(NewPassword).toMatchSnapshot();
});
