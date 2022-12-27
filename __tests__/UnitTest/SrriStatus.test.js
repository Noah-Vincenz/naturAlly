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
import {SrriStatus} from '../../src/main/scenes/goals/status/SrriStatus/index';

const getTestData = () => {
  const mock = jest.fn();
  const mockedParams = {
    route: {params: {nextScreen: ''}},
    navigation: '',
  };
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <SrriStatus {...mockedParams} />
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

describe('Test Status Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@GoalStatusScreen';
    const testId = getTestData();
    // console.log('foundScreen', JSON.stringify(testId))
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  // it('test app bar title', () => {
  //   const testId = getTestData();
  //   const text = testId.getByText('Goals.MarsLoadingScreen.header');
  //   expect(text).toBeTruthy();
  // });

  it('test slider value', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@SliderComponent').children[0];
    expect(element).toHaveProp('maximumValue', 15000);
  });

  it('test flatlist scroll', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@GoalStatusFlatList').children[0];
    expect(element).toHaveProp('scrollEnabled', true);
  });

  it('test accordion section data', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Accordion').children[0];
    expect(element.props.sections.length).toBe(4);
  });

    it('test continue button visible', () => {
      const testId = getTestData();
      const element = testId.getByTestId('@Button');
      expect(element).toBeVisible();
    });
});
