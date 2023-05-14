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
import {OtherStatusAssets} from '../../src/main/scenes/goals/status/OtherStatusAssets/index';
import {I18nManager, Platform} from 'react-native';
import {getAppToken} from '../../src/main/util/appToken';
import realm from '../../src/main/database/DatabaseConfig';
import {GestureHandlerRootView} from 'react-native-gesture-handler';

const getTestData = () => {
  const mock = jest.fn();
  const mockedParams = {
    route: {params: {nextScreen: '', netIncome: '', srriData: ''}},
    navigation: '',
  };
  return ({getByText, getByTestId} = render(
    <GestureHandlerRootView style={{flex: 1}}>
      {
        <Provider store={store}>
          <OtherStatusAssets {...mockedParams} />
        </Provider>
      }
    </GestureHandlerRootView>,
  ));
};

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

afterAll(() => {
  realm.close();
});

describe("Test Goal screen's APIs", () => {
  test('status Api Call', async () => {
    const token = await getAppToken();
    const isRTL = I18nManager.isRTL;
    const headers = {
      'Content-Type': 'application/json',
      language: isRTL ? 'de' : 'en',
      platform: Platform.OS,
      Authorization: token,
    };

    let bodyParameters = {
      formName: 'goalsStatusSafe',
      existingPropertyContractsMoveIntoNaturAlly: 'true',
      existingPensionContractsMoveIntoNaturally: 'false',
      netIncomePerMonth: 123456789,
      liquidAssets: [
        {
          description: 'qwertyu',
          amount: 1000,
        },
      ],
      plannableAssets: [
        {
          description: 'test',
          amount: 1000,
          monthlyPayment: '1234',
          fixedUntil: '2022-10-14T05:59:43.608+00:00',
        },
      ],
      individualAssets: [
        {
          description: 'test121',
          amount: 1000,
        },
      ],
      realEstateAssets: [
        {
          description: 'test121',
          amount: 1000,
        },
      ],
      otherAssets: [
        {
          description: 'test121',
          amount: 1000,
        },
      ],
      realEstateFinancing: [
        {
          description: 'test121',
          amount: 1000,
        },
      ],
      otherLiabilities: [
        {
          description: 'test121',
          amount: 1000,
        },
      ],
    };

    axios
      .post(`${baseurl}api/goalsStatusUpdate`, bodyParameters, headers)
      .then(response => expect(response.status).toBe(/20[0|1]/g))
      .catch(error => expect(error.status).toBe(401));
  });
});

describe('Test Status Continue Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@StatusContinueScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    waitFor(() => expect(foundScreen).toBeTruthy());
  });

  it('test title text', () => {
    const testId = getTestData();
    const text = testId.getByText('Goals.Status.myAssetsContinued');
    waitFor(() => expect(text).toBeTruthy());
  });

  it('test flatlist scroll', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@ListId').children[0];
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
