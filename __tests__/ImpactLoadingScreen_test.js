import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import {ImpactLoadingScreen} from '../src/main/scenes/impact/ImpactLoadingScreen';
import {Provider} from 'react-redux';
import {store} from '../src/main/store';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

test('renders correctly', () => {
  const impactScreenLoading = renderer
    .create(
      <Provider store={store}>
        <ImpactLoadingScreen />
      </Provider>,
    )
    .toJSON();
  expect(impactScreenLoading).toMatchSnapshot();
});
