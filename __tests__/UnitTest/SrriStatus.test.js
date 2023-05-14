import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';
import {render, waitFor} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import {SrriStatus} from '../../src/main/scenes/goals/status/SrriStatus/index';
import realm from '../../src/main/database/DatabaseConfig';
import {GestureHandlerRootView} from 'react-native-gesture-handler';

const getTestData = () => {
  const mock = jest.fn();
  const mockedParams = {
    route: {params: {nextScreen: ''}},
    navigation: '',
  };
  return ({getByText, getByTestId} = render(
    <GestureHandlerRootView style={{flex: 1}}>
      {
        <Provider store={store}>
          <SrriStatus {...mockedParams} />
        </Provider>
      }
    </GestureHandlerRootView>,
  ));
};

afterAll(() => {
  realm.close();
});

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

describe('Test Status Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@GoalStatusScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    waitFor(() => expect(foundScreen).toBeTruthy());
  });

  it('test slider value', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@SliderComponent').children[0];
    waitFor(() => expect(element).toHaveProp('maximumValue', 15000));
  });

  it('test flatlist scroll', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@GoalStatusFlatList').children[0];
    waitFor(() => expect(element).toHaveProp('scrollEnabled', true));
  });

  it('test accordion section data', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Accordion').children[0];
    waitFor(() => expect(element.props.sections.length).toBe(4));
  });

  it('test continue button visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Button');
    waitFor(() => expect(element).toBeVisible());
  });
});
