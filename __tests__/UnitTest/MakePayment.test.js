import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';
import axios from 'axios';
import { baseurl } from '../../src/main/config/authConfig';
import {
  fireEvent,
  render,
  screen,
  toHaveProp,
} from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { store } from '../../src/main/store';
import MakePayment from '../../src/main/scenes/finances/MakePayment';
// import logoImage from "../../src/main/resources/img/db-logo-large.png";
// resources/img/db-logo-large.png

const getTestData = () => {
  const mock = jest.fn();
  const mockedParams = {
    route: { params: { fromAccountInfo: '', fromAccount: '' } },
    navigation: '',
  };
  return ({ getByText, getByTestId } = render(
    <Provider store={store}>
      <MakePayment {...mockedParams} />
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
        changeLanguage: () => new Promise(() => { }),
      },
    };
  },
}));

describe('Test Make Payment Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@MakePaymentScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('uses correct image src', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Image');
    expect(element).toBeTruthy();
  });

  it('test container style', () => {
    const testId = getTestData();
    const text = testId.getByTestId('@MakePayment');
    expect(text).toHaveStyle({ flex: 0.8 });
  });

  it('test IBAN text', () => {
    const testId = getTestData();
    const text = testId.findAllByText('IBAN');
    expect(text).toBeTruthy();
  });

  it('test BIC text', () => {
    const testId = getTestData();
    const text = testId.findAllByText('BIC');
    expect(text).toBeTruthy();
  });

  it('test input field visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Input');
    expect(element).toBeVisible();
  });

  it('test input field placeholder label', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Input').children[0];
    expect(element.props.labelText).toBe('Amount');
  });
});
