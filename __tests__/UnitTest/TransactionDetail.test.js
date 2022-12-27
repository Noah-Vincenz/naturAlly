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
import TransactionDetail from '../../src/main/scenes/finances/TransactionDetail';

const getTestData = () => {
  const mock = jest.fn();
  const mockedParams = {
    route: {params: {transaction: ''}},
    navigation: '',
  };
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <TransactionDetail {...mockedParams}/>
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

describe('Test Transaction Detail Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@TransactionDetailScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test Sender title', () => {
    const testId = getTestData();
    const text = testId.getByText('Sender');
    expect(text).toBeTruthy();
  });

  it('test Amount title', () => {
    const testId = getTestData();
    const text = testId.getByText('Amount');
    expect(text).toBeTruthy();
  });

  it('test container style', () => {
    const testId = getTestData();
    const text = testId.getByTestId('@Container');
    expect(text).toBeVisible();
  });  

  it('test Separator visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Separator');
    expect(element).toBeVisible();
  });
});
