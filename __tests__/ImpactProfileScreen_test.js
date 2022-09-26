import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import {Provider} from 'react-redux';
import {store} from '../src/main/store';
import { ImpactProfileScreen } from '../src/main/scenes/profile/ImpactProfileScreen';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

test('renders correctly', () => {
  const impactScreen = renderer
    .create(
      <Provider store={store}>
        <ImpactProfileScreen />
      </Provider>,
    )
    .toJSON();
  expect(impactScreen).toMatchSnapshot();
});
