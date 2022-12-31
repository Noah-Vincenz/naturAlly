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
import {GoalsLoadingScreen} from '../../src/main/scenes/goals/GoalsLoadingScreen';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <GoalsLoadingScreen />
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

describe('Test Goal Loading Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@GoalsLoadingScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    waitFor(() => expect(foundScreen).toBeTruthy());
  });

  it('test app bar title', () => {
    const testId = getTestData();
    const text = testId.getByText('Goals.MarsLoadingScreen.header');
    waitFor(() => expect(text).toBeTruthy());
  });

  it('uses correct image src', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@ImagePrimary');
    waitFor(() => expect(element).toHaveProp(
      'source',
      require('../../resources/img/image_lightpink_bg_border.png'),
    ));
  });

  it('uses correct image background src', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@ImageBG');
    waitFor(() => expect(element).toHaveProp(
      'source',
      require('../../resources/img/square.png'),
    ));
  });

  it('test mars text', () => {
    const testId = getTestData();
    const text = testId.getByText('Goals.MarsLoadingScreen.mars');
    waitFor(() => expect(text).toBeTruthy());
  });

  it('test mars description text', () => {
    const testId = getTestData();
    const text = testId.getByText('Goals.MarsLoadingScreen.description');
    waitFor(() => expect(text).toBeTruthy());
  });

  it('test mars monthly contribution text', () => {
    const testId = getTestData();
    const text = testId.getByText('Goals.MarsLoadingScreen.MonthlyContribution');
    waitFor(() => expect(text).toBeTruthy());
  });

  it('test get started button visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Button');
    waitFor(() => expect(element).toBeVisible());
  });
});
