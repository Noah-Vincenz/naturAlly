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
import { RiskProfilingOutcomeScreen } from '../../src/main/scenes/profile/RiskProfilingOutcomeScreen';

const getTestData = () => {
  const mock = jest.fn();
  const mockedParams = {
    route: {params: {timeHorizonScore: '', riskToleranceScore: ''}},
    navigation: '',
  };
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <RiskProfilingOutcomeScreen {...mockedParams}/>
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

describe('Test Risk Profiling Outcome Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@OutComeScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test success msg text', () => {
    const testId = getTestData();
    const text = testId.queryAllByText('Profile.Risk.RiskOut.successMSG');
    expect(text).toBeTruthy();
  });

  it('test risk profile text', () => {
    const testId = getTestData();
    const text = testId.queryAllByText('Profile.riskProfile');
    expect(text).toBeTruthy();
  });

  it('test image source', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Image');
    expect(element).toHaveProp(
      'source',
      require('resources/img/formen/risiko/dreieck-originalorange.png'),
    );
  });

  it('test Button should visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Button');
    expect(element).toBeVisible();
  });
});
