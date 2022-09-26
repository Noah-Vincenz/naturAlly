import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import {CompleteRiskProfilingScreen} from '../src/main/scenes/risk/CompleteRiskProfilingScreen';
import {Provider} from 'react-redux';
import {store} from '../src/main/store';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

const mockNavigation = jest.fn();
jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useNavigation: () => {
    return mockNavigation;
  },
}));

test('renders correctly', () => {
  const riskCompleted = renderer
    .create(
      <Provider store={store}>
        <CompleteRiskProfilingScreen />
      </Provider>,
    )
    .toJSON();
  expect(riskCompleted).toMatchSnapshot();
});
