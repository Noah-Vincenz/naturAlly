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
import {PropertyRecommendation} from '../../src/main/scenes/goals/property/PropertyRecommendation';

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

describe('Test Property Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@ScrollView';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  //   it('test liquid asset title text', () => {
  //     const testId = getTestData();
  //     const text = testId.getByText('Goals.GoalScreen.liquidAsset');
  //     expect(text).toBeTruthy();
  //   });

  //   it('test flatlist data', () => {
  //     const testId = getTestData();
  //     const element = testId.getByTestId('@ListId').children[0];
  //     expect(element).toHaveProp('data', [0]);
  //   });

  //   it('test amount data include ","', () => {
  //     const testId = getTestData();
  //     const element = testId.getByTestId('@InputAmount');
  //     console.log('first', element.props.value);
  //     expect(element.props.value).toMatch(/,/);
  //   });

  //   it('test alert ChangesModal should visible', () => {
  //     const testId = getTestData();
  //     const element = testId.getByTestId('@Container').children[0];
  //     expect(element).toBeVisible();
  //   });
});
