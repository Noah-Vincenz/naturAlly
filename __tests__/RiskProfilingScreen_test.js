import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import {Provider} from 'react-redux';
import {store} from '../src/main/store';
import {RiskProfilingScreen} from '../src/main/scenes/profile/RiskProfilingScreen';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

test('renders correctly', () => {
  const tree = renderer
    .create(
      <Provider store={store}>
        <RiskProfilingScreen />
      </Provider>,
    )
    .toJSON();
  expect(tree).toMatchSnapshot();
});
