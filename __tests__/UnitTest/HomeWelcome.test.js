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
import {Provider, useSelector} from 'react-redux';
import {store} from '../../src/main/store';
import {HomeWelcome} from '../../src/main/scenes/home/HomeWelcome/index';

const getTestData = () => {
  const mock = jest.fn();
  const mockedParams = {
    navigation: {
      getParent: jest.fn(),
    },
  };
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <HomeWelcome {...mockedParams} />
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

describe('Test Home welcome Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@HomeWelcome';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    waitFor(() => expect(foundScreen).toBeTruthy());
  });

  it('test sun heading text', () => {
    const testId = getTestData();
    const text = testId.queryAllByText('Sun.SunHeading');
    expect(text).toBeTruthy();
  });

  it('test sun welcome text', () => {
    const testId = getTestData();
    const text = testId.queryAllByText('Sun.SunWelcomeDescription');
    expect(text).toBeTruthy();
  });

  it('test image source', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Image');
    expect(element).toHaveProp(
      'source',
      require('resources/img/sun_welcome.png'),
    );
  });

  it('test Button should visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Button');
    expect(element).toBeVisible();
  });
});
