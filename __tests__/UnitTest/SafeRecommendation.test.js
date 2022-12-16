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
import {SafeRecommendation} from '../../src/main/scenes/goals/safeOverview/SafeRecommendation';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <SafeRecommendation />
    </Provider>,
  ));
};

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

describe('Test Safe Recommendation Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@Safe';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  //   it('test goal date text', () => {
  //     const testId = getTestData();
  //     const text = testId.getByText('Goals.Status.goalEnum.goalDate');
  //     expect(text).toBeTruthy();
  //   });

  //   it('test icon name', () => {
  //     const testId = getTestData();
  //     const element = testId.getByTestId('@DateIcon');
  //     expect(element).toHaveProp('name', 'chevron-down');
  //   });

  //   it('test Days Until Goal should visible', () => {
  //     const testId = getTestData();
  //     const element = testId.getByTestId('@DaysUntilGoal');
  //     expect(element).toBeVisible();
  //   });
});
