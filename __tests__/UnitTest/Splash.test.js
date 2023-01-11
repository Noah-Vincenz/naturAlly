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
import {Splash} from '../../src/main/scenes/Splash/index';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <Splash />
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

describe('Test SplashScreen', () => {
  it('test screen Component', () => {
    const testIdName = '@SplashScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test naturAlly title', () => {
    const testId = getTestData();
    const text = testId.getByText('naturAlly');
    waitFor(() => expect(text).toBeTruthy());
  });

  it('test Aktiengesellschaft title', () => {
    const testId = getTestData();
    const text = testId.getByText('Aktiengesellschaft');
    waitFor(() => expect(text).toBeTruthy());
  });

  it('uses correct image src', () => {
    const testId = getTestData();
    const element = testId.queryAllByTestId('@ImageBG');
    waitFor(() =>
      expect(element).toHaveProp(
        'source',
        require('resources/img/login-background.png'),
      ),
    );
  });

  it('test BottomView visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@BottomView');
    waitFor(() => expect(element).toBeVisible());
  });
});
