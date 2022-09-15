import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import {HomeNavStack} from '../src/main/scenes/home/HomeNavStack';
import {Provider} from 'react-redux';
import {store} from '../src/main/store';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

jest.mock('@react-navigation/stack', () => ({
  useHeaderHeight: 0,
}));

test('renders correctly', () => {
  const home = renderer
    .create(
      <Provider store={store}>
        <HomeNavStack />
      </Provider>,
    )
    .toJSON();
  expect(home).toMatchSnapshot();
});
