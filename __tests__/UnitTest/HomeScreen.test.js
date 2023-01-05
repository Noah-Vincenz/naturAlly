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
import {Provider, useSelector} from 'react-redux';
import {store} from '../../src/main/store';
import {HomeScreen} from '../../src/main/scenes/home/Home/index';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <HomeScreen />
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

describe('Test Home Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@HomeScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test sun channel text', () => {
    const testId = getTestData();
    const text = testId.queryAllByText('Sun.Channel');
    expect(text).toBeTruthy();
  });

  it('test events text', () => {
    const testId = getTestData();
    const text = testId.queryAllByText('Drawer.Events');
    expect(text).toBeTruthy();
  });

  it('test image source', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Image');
    expect(element).toHaveProp(
      'source',
      require('resources/img/naturAlly-logo-dark.png'),
    );
  });

  it('test Button should visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@BottomContainer');
    expect(element).toBeVisible();
  });
});
