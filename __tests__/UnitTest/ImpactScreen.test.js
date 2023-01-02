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
import {ImpactScreen} from '../../src/main/scenes/impact/ImpactScreen';

const getTestData = () => {
  const mock = jest.fn();
  const mockedParams = {
    route: {params: {esgScore: '', portfolioList: ''}},
    navigation: '',
  };
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <ImpactScreen {...mockedParams} />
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

describe('Test Impact Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@ImpactScreen';
    const testId = getTestData();
    const foundScreen = waitFor(() => testId.getByTestId(testIdName));
    waitFor(() => expect(foundScreen).toBeTruthy());
  });

  it('test sustainability profile text', () => {
    const testId = getTestData();
    const text = waitFor(() => testId.getByText('EarthScreen.sustainabilityProfile'));
    waitFor(() => expect(text).toBeTruthy());
  });

  it('test reassess Msg text', () => {
    const testId = getTestData();
    const text = waitFor(() => testId.findAllByText('EarthScreen.reassessMsg'));
    waitFor(() => expect(text).toBeTruthy());
  });

  it('test Button should visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Button');
    waitFor(() => expect(element).toBeVisible());
  });
});
