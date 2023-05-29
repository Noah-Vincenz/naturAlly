import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';
import {render} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import {CompleteRiskProfilingScreen} from '../../src/main/scenes/risk/CompleteRiskProfilingScreen';
import realm from '../../src/main/database/DatabaseConfig';

const getTestData = () => {
  const mockedParams = {
    route: {
      params: {
        userVenusSection: {
          completeRiskProfileAssessment: [],
        },
      },
    },
  };
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <CompleteRiskProfilingScreen {...mockedParams} />
    </Provider>,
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

describe('Test Risk loading Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@CompleteRiskScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test venus risk text', () => {
    const testId = getTestData();
    const text = testId.getAllByText(
      'Profile.CompleteRisk.completeYourRiskProfile',
    );
    expect(text).toBeTruthy();
  });

  it('test App bar title', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@CompleteRisk').children[0];
    expect(element.props.titleName).toBe('Profile.CompleteRisk.header');
  });

  it('test background image source', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@CompleteRisk').children[0];
    expect(element).toHaveProp(
      'leftImage',
      require('../../resources/img/ic-back.png'),
    );
  });
});
