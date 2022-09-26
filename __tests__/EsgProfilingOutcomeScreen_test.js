import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import {Provider} from 'react-redux';
import {store} from '../src/main/store';
import { EsgProfilingOutcomeScreen } from '../src/main/scenes/profile/EsgProfilingOutcomeScreen';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

test('renders correctly', () => {
  const impactScreen = renderer
    .create(
      <Provider store={store}>
        <EsgProfilingOutcomeScreen />
      </Provider>,
    )
    .toJSON();
  expect(impactScreen).toMatchSnapshot();
});
