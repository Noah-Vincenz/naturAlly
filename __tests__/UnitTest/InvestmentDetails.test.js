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
import InvestmentDetails from '../../src/main/scenes/finances/InvestmentDetails';

const getTestData = () => {
  const mock = jest.fn();
  const mockedParams = {
    route: {params: {assetInvestmentData: ''}},
    navigation: '',
  };
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <InvestmentDetails {...mockedParams}/>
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

describe('Test Investment Detail Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@InvestmentDetailScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test Performance title', () => {
    const testId = getTestData();
    const text = testId.getByText('Performance');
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

  it('uses correct image src', () => {
    const testId = getTestData();
    const element = testId.queryByTestId('@Image');
    waitFor(() => expect(element).toHaveProp(
        'name',
        'ios-arrow-up-outline',
      )) 
  });

  it('test Bottom View visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@BottomView');
    expect(element).toBeVisible();
  });
});
