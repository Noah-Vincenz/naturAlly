import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';
import {
  render,
} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import {Goals} from '../../src/main/scenes/goals/Goals/index';
import realm from '../../src/main/database/DatabaseConfig';
import {GestureHandlerRootView} from 'react-native-gesture-handler';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <GestureHandlerRootView style={{flex: 1}}>
      {
        <Provider store={store}>
          <Goals
            navigation={{
              addListener: jest.fn().mockImplementation((event, callback) => {
                callback();
                //returning value for `navigationSubscription`
                return {
                  remove: jest.fn(),
                };
              }),
            }}
            changesModalAlertEnabled={true}
          />
        </Provider>
      }
    </GestureHandlerRootView>,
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

describe('Test Goals home Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@Goals';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test liquid asset title text', () => {
    const testId = getTestData();
    const text = testId.getByText('Goals.GoalScreen.liquidAsset');
    expect(text).toBeTruthy();
  });

  it('test flatlist data', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@ListId').children[0];
    expect(element).toHaveProp('data', [0]);
  });

  it('test amount data include ","', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@InputAmount');
    expect(element.props.value).toMatch(/,/);
  });

  it('test alert ChangesModal should visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Container').children[0];
    expect(element).toBeVisible();
  });
});
