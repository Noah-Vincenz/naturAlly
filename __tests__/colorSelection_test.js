import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import {ColorSelection} from '../src/main/scenes/ColorSelection';
import {Provider} from 'react-redux';
import {store} from '../src/main/store';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

test('renders correctly', () => {
  const ColorSelect = renderer
    .create(
      <Provider store={store}>
        <ColorSelection />
      </Provider>,
    )
    .toJSON();
  expect(ColorSelect).toMatchSnapshot();
});
