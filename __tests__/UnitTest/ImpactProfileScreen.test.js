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
import {ImpactProfilingScreen} from '../../src/main/scenes/impact/ImpactProfilingScreen.js';
import {getAppToken} from '../../src/main/util/appToken';
import {I18nManager, Platform} from 'react-native';
import realm from '../../src/main/database/DatabaseConfig';

const getTestData = () => {
  const mock = jest.fn();
  const props = {
    stepperCurrentIndex: 4,
  };
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <ImpactProfilingScreen {...props} />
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

describe("Test Impact profile screen's APIs", () => {
  test('retrieve ESG Profile Data Api Call', async () => {
    const token = await getAppToken();
    const isRTL = I18nManager.isRTL;
    const headers = {
      'Content-Type': 'application/json',
      language: isRTL ? 'de' : 'en',
      platform: Platform.OS,
      Authorization: token,
    };

    axios
      .get(`${baseurl}api/retrieveEsgProfileData`, headers)
      .then(response => expect(response.status).toBe(/20[0|1]/g))
      .catch(error => expect(error.status).toBe(401));
  });

  test('Impact Profile Update Api Call', async () => {
    const token = await getAppToken();
    const isRTL = I18nManager.isRTL;
    const headers = {
      'Content-Type': 'application/json',
      language: isRTL ? 'de' : 'en',
      platform: Platform.OS,
      Authorization: token,
    };

    let bodyParameters = {
      goalsImportantForYou: ['asdfgh', '123456789'],
      wantToKnowWhereMoneyIsInvested: 'asdfghj',
      restrictOrExcludeTopicsFromInvestment: ['trial', 'true'],
      descriptionYouFeelMostComfortableWith: 'asdfghjkl',
    };

    axios
      .post(`${baseurl}api/esgProfileUpdate`, bodyParameters, headers)
      .then(response => expect(response.status).toBe(/20[0|1]/g))
      .catch(error => expect(error.status).toBe(401));
  });
});

describe('Test Impact Profile Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@ImpactProfilingScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test header title text', () => {
    const testId = getTestData();
    const text = testId.getByTestId('@ImpactProfile').children[0];
    expect(text.props.titleName).toBe('Profile.ESG.header');
  });

  it('test FlatList scroll should be horizontal', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@FlatList').children[0];
    expect(element.props.horizontal).toBe(true);
  });
});
