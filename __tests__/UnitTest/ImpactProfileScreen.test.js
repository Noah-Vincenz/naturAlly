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
import {ImpactProfileScreen} from '../../src/main/scenes/profile/ImpactProfileScreen';

const getTestData = () => {
  const mock = jest.fn();
  const props = {
    stepperCurrentIndex: 4,
  };
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <ImpactProfileScreen {...props} />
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

describe("Test Impact profile screen's APIs", () => {
  test('retrieve ESG Profile Data Api Call', () => {
    let config = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    axios
      .get(`${baseurl}api/retrieveEsgProfileData`, config)
      .then(response => expect(response.status).toBe(200))
      .catch(error => expect(error.status).toBe(401));
  });

  test('Impact Profile Update Api Call', () => {
    let config = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    let bodyParameters = {
      goalsImportantForYou: ['asdfgh', '123456789'],
      wantToKnowWhereMoneyIsInvested: 'asdfghj',
      restrictOrExcludeTopicsFromInvestment: ['trial', 'true'],
      descriptionYouFeelMostComfortableWith: 'asdfghjkl',
    };

    axios
      .post(`${baseurl}api/esgProfileUpdate`, config, bodyParameters)
      .then(response => expect(response.status).toBe(200))
      .catch(error => expect(error.status).toBe(401));
  });
});

describe('Test Impact Profile Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@ImpactProfileScreen';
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
