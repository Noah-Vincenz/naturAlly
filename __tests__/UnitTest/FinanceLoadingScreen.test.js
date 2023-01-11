import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';
import axios from 'axios';
import {baseurl} from '../../src/main/config/authConfig';
import {
  render,
  screen,
  toHaveProp,
  waitFor,
} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import {FinanceLoadingScreen} from '../../src/main/scenes/finances/FinanceLoadingScreen';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <FinanceLoadingScreen />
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

describe('Test Finance Loading Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@FinanceLoadingScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test app bar title', () => {
    const testId = getTestData();
    const text = testId.getByText('Finances.MercuryFinances');
    waitFor(() => expect(text).toBeTruthy());
  });

  it('uses correct image src', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Image');
    waitFor(() =>
      expect(element).toHaveProp(
        'source',
        require('../../resources/img/image_lightgreen_bg_border.png'),
      ),
    );
  });

  it('uses correct image background src', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@ImageBG');
    waitFor(() =>
      expect(element).toHaveProp(
        'source',
        require('../../resources/img/square.png'),
      ),
    );
  });

  it('test Finances Mercury text', () => {
    const testId = getTestData();
    const text = testId.getByText('Finances.Mercury');
    waitFor(() => expect(text).toBeTruthy());
  });

  it('test finances description text', () => {
    const testId = getTestData();
    const text = testId.getByText('Finances.description');
    waitFor(() => expect(text).toBeTruthy());
  });

  it('test Finances.points text', () => {
    const testId = getTestData();
    const text = testId.getByText('Finances.points');
    waitFor(() => expect(text).toBeTruthy());
  });

  it('test get started button visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Button');
    waitFor(() => expect(element).toBeVisible());
  });
});
