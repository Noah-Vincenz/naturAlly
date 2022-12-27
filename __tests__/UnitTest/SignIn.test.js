import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';
import axios from 'axios';
import {baseurl} from '../../src/main/config/authConfig';
import {SignIn} from '../../src/main/scenes/SignIn';
import {
  fireEvent,
  render,
  screen,
  toHaveProp,
} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import {emailRegex} from '../../src/main/util/constants';
// import {toHaveProp} from '@testing-library/jest-native';

describe("Test SignIn screen's APIs", () => {
  test('login Api Call', () => {
    let config = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    let bodyParameters = {
      email: 'a@a.com',
      password: 'A@a.com',
    };

    axios
      .post(`${baseurl}api/login`, config, bodyParameters)
      .then(response => expect(response.status).toBe(200))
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
    // const {getByTestId} = await render(
    //   <Provider store={store}>
    //     <SignIn />
    //   </Provider>,
    // );
    const testId = getTestData();
    const element = testId.getByTestId('@ImageLogin');
    expect(element).toHaveProp(
      'source',
      require('resources/img/naturAlly-logo-dark.png'),
    );
    // or
    // expect(image).toHaveAttribute('src', 'resources/img/naturAlly-logo-dark.png');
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
    fireEvent.changeText(element, 'a@a.com');
    expect(element.props.value).toMatch(emailRegex);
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
});
