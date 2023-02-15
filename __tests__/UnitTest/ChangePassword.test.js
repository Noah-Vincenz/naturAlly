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
import ChangePassword from '../../src/main/scenes/Settings/ChangePassword/ChangePassword';
import {emailRegex} from '../../src/main/util/constants';
import {getAppToken} from '../../src/main/util/appToken';
import {I18nManager, Platform} from 'react-native';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <ChangePassword />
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

describe("Test Change password screen's APIs", () => {
  test('Change password Api Call', async () => {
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
    };

    axios
      .post(`${baseurl}api/forgotPassword`, bodyParameters, headers)
      .then(response => expect(response.status).toBe(/20[0|1]/g))
      .catch(error => expect(error.status).toBe(401));
  });
});

describe('Test Forgot Password Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@ChangePasswordScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test password text input', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@password');
    waitFor(() => expect(element).toHaveProp('secureTextEntry'));
  });

  
});
