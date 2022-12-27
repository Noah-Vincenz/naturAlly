import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';
import axios from 'axios';
import {baseurl} from '../../src/main/config/authConfig';
import {
  fireEvent,
  render,
  screen,
  toHaveProp,
} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import {ForgotPasswordScreen} from '../../src/main/scenes/landing/ForgotPasswordScreen';
import {emailRegex} from '../../src/main/util/constants';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <ForgotPasswordScreen />
    </Provider>,
  ));
};

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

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

describe("Test Forgot password screen's APIs", () => {
  test('forgot password Api Call', () => {
    let config = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    let bodyParameters = {
      email: 'a@a.com',
    };

    axios
      .post(`${baseurl}api/forgotPassword`, config, bodyParameters)
      .then(response => expect(response.status).toBe(200))
      .catch(error => expect(error.status).toBe(401));
  });
});

describe('Test Forgot Password Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@ForgotPasswordScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test forgot password text', () => {
    const testId = getTestData();
    const text = testId.getByText('Login.ForgotPassword');
    expect(text).toBeTruthy();
  });

  it('test image source', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Image');
    expect(element).toHaveProp(
      'source',
      require('resources/img/naturAlly-logo-dark.png'),
    );
  });

  it('test email text input', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Input');
    fireEvent.changeText(element, 'a@a.com');
    expect(element.props.value).toMatch(emailRegex);
  });

  it('test Button should visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Button');
    expect(element).toBeVisible();
  });
});
