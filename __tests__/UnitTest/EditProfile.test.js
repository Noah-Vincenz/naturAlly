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
import EditProfile from '../../src/main/scenes/Settings/EditProfile/EditProfile';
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

// describe("Test Edit Profile Screen's API", () => {
//   test('Edit Profile Api Call', async () => {
//     const token = await getAppToken();
//     const isRTL = I18nManager.isRTL;
//     const headers = {
//       'Content-Type': 'application/json',
//       language: isRTL ? 'de' : 'en',
//       platform: Platform.OS,
//       Authorization: token,
//     };

//     let bodyParameters = {
//       email: 'REDACTED_TEST_EMAIL',
//       password: 'REDACTED_TEST_PASSWORD',
//       phoneNumber: '+911236547457',
//       firstName: 'abc',
//       lastName: 'qei',
//     };

//     axios
//       .post(`${baseurl}api/userBasicInfoUpdate`, bodyParameters, headers)
//       .then(response => expect(response.status).toBe(/20[0|1]/g))
//       .catch(error => expect(error.status).toBe(401));
//   });
// });

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <EditProfile />
    </Provider>,
  ));
};

describe('Test SignIn Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@EditProfileScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    waitFor(() => expect(foundScreen).toBeTruthy());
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

  it('test email text input', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@email');
    fireEvent.changeText(element, 'REDACTED_TEST_EMAIL');
    waitFor(() => expect(element.props.value).toMatch(emailRegex));
  });

 
});
