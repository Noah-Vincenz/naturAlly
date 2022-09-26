import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import {Provider} from 'react-redux';
import {store} from '../src/main/store';
import { OptimiseProfileScreen } from '../src/main/scenes/profile/OptimiseProfileScreen';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

test('renders correctly', () => {
  const tree = renderer
    .create(
      <Provider store={store}>
        <OptimiseProfileScreen />
      </Provider>,
    )
    .toJSON();
  expect(tree).toMatchSnapshot();
});
