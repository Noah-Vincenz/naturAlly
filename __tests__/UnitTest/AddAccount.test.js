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
import AddAccount from '../../src/main/scenes/finances/AddAccount';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <AddAccount />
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

describe('Test Add Account Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@AddAccountScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test Mercury Finances title', () => {
    const testId = getTestData();
    const text = testId.queryAllByText('Finances.MercuryFinances');
    expect(text).toBeTruthy();
  });

  it('test search input have labelText to search', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@AddAccountScreen').children[0]
    expect(element.props.labelText).toBe('Search');
  });

  it('test Search Input should be visible', () => {
    const testId = getTestData();
    const text = testId.getByTestId('@SearchInput');
    expect(text).toBeTruthy();
  });
});
