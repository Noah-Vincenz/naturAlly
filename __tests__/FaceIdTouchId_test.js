import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import {FaceIdTouchId} from '../src/main/scenes/faceIdTouchId';
import {Provider} from 'react-redux';
import {store} from '../src/main/store';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

test('renders correctly', () => {
  const faceId = renderer
    .create(
      <Provider store={store}>
        <FaceIdTouchId />
      </Provider>,
    )
    .toJSON();
  expect(faceId).toMatchSnapshot();
});
