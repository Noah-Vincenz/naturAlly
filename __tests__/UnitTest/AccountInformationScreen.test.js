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
import {AccountInformationScreen} from '../../src/main/scenes/finances/AccountInformationScreen';

const getTestData = () => {
  const mock = jest.fn();
  const mockedParams = {
    route: {params: {fromAccount: ''}},
    navigation: '',
  };
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <AccountInformationScreen {...mockedParams} />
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

describe('Test Account Information Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@AccountInfoScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test container style', () => {
    const testId = getTestData();
    const text = testId.getByTestId('@AccountInfo');
    expect(text).toHaveStyle({flex: 0.8});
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

  it('uses correct image src', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Image');
    expect(element).toHaveProp(
      'source',
      require('resources/img/db-logo-large.png'),
    );
  });

  it('test Transaction View should be visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@TransactionView');
    expect(element).toBeVisible();
  });

  it('test Popover View should be visible', () => {
    const testId = getTestData();
    const element = testId.queryByTestId('@Popover');
    waitFor(() => expect(element).toBeVisible());
  });
});
