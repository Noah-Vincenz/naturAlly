import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';
import axios from 'axios';
import {baseurl} from '../../src/main/config/authConfig';
import {
  render,
  screen,
  toHaveProp,
  waitFor,
} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import {NewPasswordScreen} from '../../src/main/scenes/NewPassWord';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <NewPasswordScreen />
    </Provider>,
  ));
};

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');

jest.mock('react-i18next', () => ({
  useTranslation: () => {
    return {
      t: str => str,
      i18n: {
        changeLanguage: () => new Promise(() => {}),
      },
    };
  },
}));

describe('Test New Password Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@NewPasswordScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test app bar title', () => {
    const testId = getTestData();
    const text = testId.getByText('Login.HeadingTextPrimary');
    waitFor(() => expect(text).toBeTruthy());
  });

  it('test Heading Text Secondry title', () => {
    const testId = getTestData();
    const text = testId.getByText('Login.HeadingTextSecondry');
    waitFor(() => expect(text).toBeTruthy());
  });

  it('test BottomLink title', () => {
    const testId = getTestData();
    const text = testId.queryAllByText('Login.BottomLink');
    waitFor(() => expect(text).toBeTruthy());
  });

  it('uses correct image src', () => {
    const testId = getTestData();
    const element = testId.queryAllByTestId('@ImageBG');
    waitFor(() =>
      expect(element).toHaveProp(
        'source',
        require('resources/img/login-background.png'),
      ),
    );
  });

  //   it('uses correct image background src', () => {
  //     const testId = getTestData();
  //     const element = testId.getByTestId('@ImageBG');
  //     waitFor(() =>
  //       expect(element).toHaveProp(
  //         'source',
  //         require('../../resources/img/square.png'),
  //       ),
  //     );
  //   });

  it('test get started button visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Button');
    waitFor(() => expect(element).toBeVisible());
  });
});
