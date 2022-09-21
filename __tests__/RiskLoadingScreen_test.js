import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import {RiskLoadingScreen} from '../src/main/scenes/risk/RiskLoadingScreen';
import {Provider} from 'react-redux';
import {store} from '../src/main/store';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

test('renders correctly', () => {
  const riskLoading = renderer
    .create(
      <Provider store={store}>
        <RiskLoadingScreen />
      </Provider>,
    )
    .toJSON();
  expect(riskLoading).toMatchSnapshot();
});
