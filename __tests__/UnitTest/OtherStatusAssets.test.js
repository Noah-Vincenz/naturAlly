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
import {OtherStatusAssets} from '../../src/main/scenes/goals/status/OtherStatusAssets';

const getTestData = () => {
  const mock = jest.fn();
  const mockedParams = {
    route: {params: {nextScreen: '', netIncome: '', srriData: ''}},
    navigation: '',
  };
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <OtherStatusAssets {...mockedParams} />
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

describe("Test Goal screen's APIs", () => {
  test('status Api Call', () => {
    let config = {
      headers: {
        'Content-Type': 'application/json',
      },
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
      .post(`${baseurl}api/goalsStatusUpdate`, config, bodyParameters)
      .then(response => expect(response.status).toBe(200))
      .catch(error => expect(error.status).toBe(401));
  });
});

describe('Test Status Continue Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@StatusContinueScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test title text', () => {
    const testId = getTestData();
    const text = testId.getByText('Goals.Status.myAssetsContinued');
    expect(text).toBeTruthy();
  });

  it('test flatlist scroll', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@ListId').children[0];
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
