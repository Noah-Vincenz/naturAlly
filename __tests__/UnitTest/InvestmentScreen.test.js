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
import InvestmentScreen from '../../src/main/scenes/finances/InvestmentScreen';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <InvestmentScreen />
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

describe('Test Investment Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@InvestmentScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test Your balance title', () => {
    const testId = getTestData();
    const text = testId.getByText('Your balance');
    expect(text).toBeTruthy();
  });

  it('test Assets title', () => {
    const testId = getTestData();
    const text = testId.getByText('Assets');
    expect(text).toBeTruthy();
  });

  it('test Line Chart should be withVerticalLines', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@LineChart').children[0]
    expect(element.props.withVerticalLines).toBe(false);
  });

  it('test Line Chart height should be 220', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@LineChart').children[0]
    expect(element.props.height).toBe(220);
  });
});
