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
import MyFamily from '../../src/main/scenes/MyFamily';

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

describe("Test Color Family Screen's API", () => {
  test('userBasicInfoUpdate Api Call', () => {
    let config = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    let bodyParameters = {
      myFamily: {
        spouse: {
          personName: 'test',
          dateOfBirth: '2022-10-04T06:43:50.525+00:00',
        },
        children: [
          {
            personName: 'child1',
            dateOfBirth: '2022-10-04T06:43:50.525+00:00',
          },
        ],
      },
    };

    axios
      .post(`${baseurl}api/userProfileCompleteForm`, config, bodyParameters)
      .then(response => expect(response.status).toBe(200))
      .catch(error => expect(error.status).toBe(401));
  });
});

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId, getByPlaceholderText} = render(
    <Provider store={store}>
      <MyFamily />
    </Provider>,
  ));
};

const checkDate = date => {
  return typeof date;
};
describe('Test my family Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@MyFamilyScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test logo correct image src', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@DateIcon');
    expect(element).toHaveProp(
      'source',
      require('resources/img/date-inactive.png'),
    );
  });

  it('test Heading Text', () => {
    const testId = getTestData();
    const text = testId.getByText('MyFamily.MyFamilyLabel');
    expect(text).toBeTruthy();
  });

  it('test partner input', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@PartnerInput');
    expect(element).toBeEnabled();
  });

  it('test children placeholder', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@ChildInput');
    expect(element).toBeTruthy();
  });
});
