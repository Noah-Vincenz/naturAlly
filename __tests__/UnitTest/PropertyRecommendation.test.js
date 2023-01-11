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
import {PropertyRecommendation} from '../../src/main/scenes/goals/property/PropertyRecommendation/index';
import realm from '../../src/main/database/DatabaseConfig';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <PropertyRecommendation
        navigation={{
          addListener: jest.fn().mockImplementation((event, callback) => {
            callback();
            //returning value for `navigationSubscription`
            return {
              remove: jest.fn(),
            };
          }),
        }}
      />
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

afterAll(() => {
  realm.close();
});

describe('Test Property Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@ScrollView';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test goal date text', () => {
    const testId = getTestData();
    const text = testId.getByText('Goals.Status.goalEnum.goalDate');
    expect(text).toBeTruthy();
  });

  it('test days until goal text', () => {
    const testId = getTestData();
    const text = testId.getByText('Goals.Status.goalEnum.daysUntilGoal');
    expect(text).toBeTruthy();
  });

  it('test Days Until Goal should visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@DaysUntilGoal');
    expect(element).toBeVisible();
  });

  it('test daily saving rate should visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@DailySavingRate');
    expect(element).toBeVisible();
  });
});
