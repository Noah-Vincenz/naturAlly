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
import {RiskLoadingScreen} from '../../src/main/scenes/risk/RiskLoadingScreen';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <RiskLoadingScreen />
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

describe('Test Risk loading Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@RiskLoadingScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test venus risk text', () => {
    const testId = getTestData();
    const text = testId.getByText('ImpactScreen.venusRisk');
    expect(text).toBeTruthy();
  });

  it('test image source', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Image');
    expect(element).toHaveProp(
      'source',
      require('../../resources/img/image_yellow_bg_border.png'),
    );
  });

  it('test background image source', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@ImageBG');
    expect(element).toHaveProp(
      'source',
      require('../../resources/img/square.png'),
    );
  });

  it('test Button should visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Button');
    expect(element).toBeVisible();
  });
});
