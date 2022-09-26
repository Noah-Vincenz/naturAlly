import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import {RiskScreen} from '../src/main/scenes/risk/RiskScreen';
import {Provider} from 'react-redux';
import {store} from '../src/main/store';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

test('renders correctly', () => {
  const risk = renderer
    .create(
      <Provider store={store}>
        <RiskScreen />
      </Provider>,
    )
    .toJSON();
  expect(risk).toMatchSnapshot();
});
