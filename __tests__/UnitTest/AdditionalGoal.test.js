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
import {emailRegex, phoneNoRegex} from '../../src/main/util/constants';
import {ColorSelection} from '../../src/main/scenes/ColorSelection';
import {getAppToken} from '../../src/main/util/appToken';
import {I18nManager, Platform} from 'react-native';
import {AdditionalGoal} from '../../src/main/scenes/goals/AdditionalGoal/index';
import realm from '../../src/main/database/DatabaseConfig';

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

const getTestData = () => {
  const mock = jest.fn();
  const mockedParams = {
    route: {params: {displayGoalValue: ''}},
    navigation: '',
  };
  return ({getByText, getByTestId, getByPlaceholderText} = render(
    <Provider store={store}>
      <AdditionalGoal {...mockedParams} />
    </Provider>,
  ));
};

afterAll(() => {
  realm.close();
});

describe('Test Additional Goal Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@AdditionalGoalScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test logo correct image src', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Image');
    expect(element).toHaveProp(
      'source',
      require('resources/img/date-inactive.png'),
    );
  });

  it('test Heading Text', () => {
    const testId = getTestData();
    const text = testId.getByText('Goals.AdditionalGoal.goalDateExplanation');
    expect(text).toBeTruthy();
  });

  it('test name input', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@InputName');
    expect(element).toBeEnabled();
  });

  it('test input description visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@InputDes');
    expect(element).toBeTruthy();
  });

  it('test children placeholder', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Button');
    expect(element).toBeTruthy();
  });

  it('test children placeholder', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@SelectedDay');
    expect(element).toBeTruthy();
  });

  it('test children placeholder', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@ActionButton').children[0];
    expect(element.props.fontSize).toBe(17);
  });
});
