import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import {Signup} from '../src/main/scenes/Signup';
import {Provider} from 'react-redux';
import {store} from '../src/main/store';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

test('renders correctly', () => {
  const tree = renderer
    .create(
      <Provider store={store}>
        <Signup />
      </Provider>,
    )
    .toJSON();
  expect(tree).toMatchSnapshot();
});
