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
import { ImpactLoadingScreen } from '../../src/main/scenes/impact/ImpactLoadingScreen';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <ImpactLoadingScreen />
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


describe('Test Impact loading Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@ImpactLoadingScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test earth text', () => {
    const testId = getTestData();
    const text = testId.getByText('EarthScreen.earth');
    expect(text).toBeTruthy();
  });

  it('test earth profile text', () => {
    const testId = getTestData();
    const text = testId.getByText('EarthScreen.esgProfile');
    expect(text).toBeTruthy();
  });

  it('test earth personal Msg text', () => {
    const testId = getTestData();
    const text = testId.getByText('EarthScreen.personalMsg');
    expect(text).toBeTruthy();
  });

  it('test header title name', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@ImpactLoading').children[0]
    expect(element.props.titleName).toBe('EarthScreen.earthImpact')
  });

  it('test image source', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Image');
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
