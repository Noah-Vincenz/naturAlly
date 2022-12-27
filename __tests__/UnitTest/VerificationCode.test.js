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
import {VerificationCode} from '../../src/main/scenes/VerificationCode';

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

jest.mock('react-native-otp-inputs', () => 'OtpInputs');

describe("Test Verification Code Screen's API", () => {
  test('Otp Verification Api Call', () => {
    let config = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    let bodyParameters = {
      email: 'acert13+test1@gmail.com',
      otpCode: 1234,
    };

    axios
      .post(`${baseurl}api/otpVerification`, config, bodyParameters)
      .then(response => expect(response.status).toBe(200))
      .catch(error => expect(error.status).toBe(401));
  });
});

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <VerificationCode />
    </Provider>,
  ));
};

describe('Test Verification code Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@VerificationCodeScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('uses correct image src', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@ImgBG');
    expect(element).toHaveProp(
      'source',
      require('resources/img/login-background.png'),
    );
  });

  it('test Heading Text', () => {
    const testId = getTestData();
    const text = testId.getByText('VerificationCode.HeadingText');
    expect(text).toBeTruthy();
  });

  it('test Paragraph Text', () => {
    const testId = getTestData();
    const text = testId.getByText('VerificationCode.ParagraphText');
    expect(text).toBeTruthy();
  });

  it('test otp input field number', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@OTPInput');
    expect(element).toHaveProp('numberOfInputs', 4);
  });
});
