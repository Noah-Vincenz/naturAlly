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
import CurrentSavingScreen, { data } from '../../src/main/scenes/finances/CurrentSavingScreen';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <CurrentSavingScreen />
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

describe('Test Current & Saving Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@CurrentSavingScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test Flat list data', () => {
    const testId = getTestData();
    const text = testId.getByTestId('@CurrentSavingScreen').children[0];
    expect(text.props.data[0].title).toContain('Wise');
  });

  it('test Finances add button text', () => {
    const testId = getTestData();
    const text = testId.getByText('Finances.addBTN');
    expect(text).toBeTruthy();
  });

  it('test add button button visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Button');
    expect(element).toBeVisible();
  });
});
