import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import {ImpactScreen} from '../src/main/scenes/impact/ImpactScreen';
import {Provider} from 'react-redux';
import {store} from '../src/main/store';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

test('renders correctly', () => {
  const impactScreen = renderer
    .create(
      <Provider store={store}>
        <ImpactScreen />
      </Provider>,
    )
    .toJSON();
  expect(impactScreen).toMatchSnapshot();
});
