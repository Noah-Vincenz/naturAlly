import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';
import axios from 'axios';
import {baseurl} from '../../src/main/config/authConfig';
import {SignIn} from '../../src/main/scenes/SignIn/index';
import {
  fireEvent,
  render,
  screen,
  toHaveProp,
} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import {emailRegex} from '../../src/main/util/constants';
import {getAppToken} from '../../src/main/util/appToken';
import {I18nManager, Platform} from 'react-native';
import realm from '../../src/main/database/DatabaseConfig';

afterAll(() => {
  realm.close();
});

describe("Test SignIn screen's APIs", () => {
  test('login Api Call', async () => {
    const token = await getAppToken();
    const isRTL = I18nManager.isRTL;
    const headers = {
      'Content-Type': 'application/json',
      language: isRTL ? 'de' : 'en',
      platform: Platform.OS,
      Authorization: token,
    };

    let bodyParameters = {
      email: 'REDACTED_TEST_EMAIL',
      password: 'REDACTED_TEST_PASSWORD',
    };

    axios
      .post(`${baseurl}login`, bodyParameters, headers)
      .then(response => {
        expect(response.status).toBe(/20[0|1]/g);
      })
      .catch(error => expect(error.status).toBe(401));
  });
});

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <SignIn />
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

describe('Test SignIn Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@SignInScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('uses correct image src', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@ImageLogin');
    expect(element).toHaveProp(
      'source',
      require('resources/img/naturAlly-logo-dark.png'),
    );
  });

  it('uses correct image src', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@ImageBG');
    expect(element).toHaveProp(
      'source',
      require('resources/img/login-background.png'),
    );
  });

  it('test text Heading Text', () => {
    const testId = getTestData();
    const text = testId.getByText('Login.HeadingTextPrimary');
    expect(text).toBeTruthy();
  });

  it('test text Heading Text secondary', () => {
    const testId = getTestData();
    const text = testId.getByText('Login.HeadingTextSecondry');
    expect(text).toBeTruthy();
  });

  it('test email text input', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@email');
    fireEvent.changeText(element, 'REDACTED_TEST_EMAIL');
    expect(element.props.value).toMatch(emailRegex);
  });

  test('Should apply the value when changing text', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@email');
    fireEvent.changeText(element, 'REDACTED_TEST_EMAIL');
    expect(element.props.value).toBe('REDACTED_TEST_EMAIL');
  });

  it('test password text input', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@password');
    expect(element).toHaveProp('secureTextEntry');
  });

  it('test forgot password visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@ForgotPassword');
    expect(element).toBeVisible();
  });

  it('test forgot password visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Button');
    expect(element).toBeVisible();
  });
});
