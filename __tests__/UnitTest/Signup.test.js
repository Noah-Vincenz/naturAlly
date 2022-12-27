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
import {emailRegex, phoneNoRegex} from '../../src/main/util/constants';
import {Signup} from '../../src/main/scenes/Signup';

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

describe("Test SignUp Screen's API", () => {
  test('Signup Api Call', () => {
    let config = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    let bodyParameters = {
      email: 'a@a.com',
      password: 'A@a.com',
      phoneNumber: '+911236547457',
      firstName: 'abc',
      lastName: 'qei',
    };

    axios
      .post(`${baseurl}api/register`, config, bodyParameters)
      .then(response => expect(response.status).toBe(200))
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
    expect(foundScreen).toBeTruthy();
  });

  it('uses correct image src', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@ImageBG');
    expect(element).toHaveProp(
      'source',
      require('resources/img/naturAlly-logo-dark.png'),
    );
  });

  it('test First Name text input', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@FirstName');
    expect(element).toBeEnabled();
  });

  it('test Last Name text input', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@LastName');
    expect(element).toBeEnabled();
  });

  it('test phone number text input', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@PhoneNo');
    fireEvent.changeText(element, '1234567890');
    expect(element.props.value).toMatch(phoneNoRegex);
  });

  it('test email text input', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@email');
    fireEvent.changeText(element, 'a@a.com');
    expect(element.props.value).toMatch(emailRegex);
  });

  it('test password text input', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@password');
    expect(element).toHaveProp('secureTextEntry');
  });

  it('test Button', () => {
    const testId = getTestData();
    const parent = getByTestId('@ParentBTN');
    const child = getByTestId('@ChildBTN');
    const child2 = getByTestId('@ChildBTN2');
    expect(parent).toContainElement(child);
    expect(parent).toContainElement(child2);
    expect(child).toContainElement(child2);
  });
});
