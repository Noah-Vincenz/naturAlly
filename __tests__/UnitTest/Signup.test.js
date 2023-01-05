import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';
import axios from 'axios';
import {baseurl} from '../../src/main/config/authConfig';
import {
  fireEvent,
  render,
  screen,
  toHaveProp,
  waitFor,
} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import {emailRegex, phoneNoRegex} from '../../src/main/util/constants';
import {Signup} from '../../src/main/scenes/Signup/index';
import {getAppToken} from '../../src/main/util/appToken';
import {I18nManager, Platform} from 'react-native';
import realm from '../../src/main/database/DatabaseConfig';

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

afterAll(() => {
  realm.close();
});

describe("Test SignUp Screen's API", () => {
  test('Signup Api Call', async () => {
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
      phoneNumber: '+911236547457',
      firstName: 'abc',
      lastName: 'qei',
    };

    axios
      .post(`${baseurl}api/register`, bodyParameters, headers)
      .then(response => expect(response.status).toBe(/20[0|1]/g))
      .catch(error => expect(error.status).toBe(401));
  });
});

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <Signup />
    </Provider>,
  ));
};

describe('Test SignIn Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@SignUpScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    waitFor(() => expect(foundScreen).toBeTruthy());
  });

  it('uses correct image src', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@ImageBG');
    waitFor(() =>
      expect(element).toHaveProp(
        'source',
        require('resources/img/naturAlly-logo-dark.png'),
      ),
    );
  });

  it('test First Name text input', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@FirstName');
    waitFor(() => expect(element).toBeEnabled());
  });

  it('test Last Name text input', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@LastName');
    waitFor(() => expect(element).toBeEnabled());
  });

  it('test phone number text input', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@PhoneNo');
    fireEvent.changeText(element, '1234567890');
    waitFor(() => expect(element.props.value).toMatch(phoneNoRegex));
  });

  it('test email text input', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@email');
    fireEvent.changeText(element, 'REDACTED_TEST_EMAIL');
    waitFor(() => expect(element.props.value).toMatch(emailRegex));
  });

  it('test password text input', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@password');
    waitFor(() => expect(element).toHaveProp('secureTextEntry'));
  });

  it('test Button', () => {
    const testId = getTestData();
    const parent = getByTestId('@ParentBTN');
    const child = getByTestId('@ChildBTN');
    const child2 = getByTestId('@ChildBTN2');
    waitFor(() => expect(parent).toContainElement(child));
    waitFor(() => expect(parent).toContainElement(child2));
    waitFor(() => expect(child).toContainElement(child2));
  });
});
