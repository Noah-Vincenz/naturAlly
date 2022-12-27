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
import {RiskProfilingScreen} from '../../src/main/scenes/profile/RiskProfilingScreen';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <RiskProfilingScreen item={7} />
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

describe("Test Risk Profile screen's APIs", () => {
  test('retrieve Risk Profile Data Api Call', () => {
    let config = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    let bodyParameters = {
      dataOf: 'riskProfileAssessment',
    };

    axios
      .post(`${baseurl}api/retrieveRiskProfileData`, config, bodyParameters)
      .then(response => expect(response.status).toBe(200))
      .catch(error => expect(error.status).toBe(401));
  });

  test('Risk Profile Update Api Call', () => {
    let config = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    let bodyParameters = {
      formType: 'riskProfileAssessment',
      planToBeginWithdrawMoneyFromInvestment: 'qwertyu',
      fundsToSpendWithInTime: 'fundsToSpendWithInTime',
      describeInvestmentKnowledgeAs: 'describeInvestmentKnowledgeAs',
      concernedAboutInvestedMoney: 'concernedAboutInvestedMoney',
      investmentsCurrentlyOwned: 'investmentsCurrentlyOwned',
      investmentScenarioQuestion: 'investmentScenarioQuestion',
      riskProfileAssessChartAvgAnnualReturn:
        'riskProfileAssessChartAvgAnnualReturn',
    };

    axios
      .post(`${baseurl}api/riskProfileUpdate`, config, bodyParameters)
      .then(response => expect(response.status).toBe(200))
      .catch(error => expect(error.status).toBe(401));
  });
});

describe('Test Risk profile Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@RiskProfileScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test risk profile header', () => {
    const testId = getTestData();
    const text = testId.getByTestId('@RiskProfile').children[0];
    expect(text.props.titleName).toBe('Profile.Risk.header');
  });
});
