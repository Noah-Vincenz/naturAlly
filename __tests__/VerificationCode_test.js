import 'react-native-gesture-handler/jestSetup';
import React from 'react';
import renderer from 'react-test-renderer';
import { VerificationCode } from '../src/main/scenes/VerificationCode';
import { Provider } from 'react-redux';
import { store } from '../src/main/store';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: key => key })
}));

jest.mock('redux-persist', () => {
  const real = jest.requireActual('redux-persist');
  return {
    ...real,
    persistReducer: jest
      .fn()
      .mockImplementation((config, reducers) => reducers),
  };
});

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

test('renders correctly', () => {
  const verificationCode = renderer
    .create(
      <Provider store={store}>
        <VerificationCode />
      </Provider>,
    )
    .toJSON();
  expect(verificationCode).toMatchSnapshot();
});
