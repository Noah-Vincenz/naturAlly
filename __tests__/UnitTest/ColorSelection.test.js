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

describe("Test Color Selection Screen's API", () => {
  test('userBasicInfoUpdate Api Call', () => {
    let config = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    let bodyParameters = {
      colorSelection: '#ffffff',
      dateOfBirth: '2012-09-20T04:38:56.549z',
      postCode: '12344',
    };

    axios
      .post(`${baseurl}api/userBasicInfoUpdate`, config, bodyParameters)
      .then(response => expect(response.status).toBe(200))
      .catch(error => expect(error.status).toBe(401));
  });
});

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId, getByPlaceholderText} = render(
    <Provider store={store}>
      <ColorSelection />
    </Provider>,
  ));
};

const checkDate = date => {
  return typeof date;
};
describe('Test Color Selection Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@ColorSelectionScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test logo correct image src', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Image');
    expect(element).toHaveProp(
      'source',
      require('resources/img/naturAlly-logo-dark.png'),
    );
  });

  it('test date icon src', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@DateIcon');
    expect(element).toHaveProp(
      'source',
      require('resources/img/date-inactive.png'),
    );
  });

  it('test Heading Text', () => {
    const testId = getTestData();
    const text = testId.getByText('ColorSelection.DobPlaceholder');
    expect(text).toBeTruthy();
  });

  it('test post code placeholder', () => {
    const testId = getTestData();
    const element = testId.getByPlaceholderText(
      'ColorSelection.PostcodePlaceholder',
    );
    expect(element).toBeTruthy();
  });
});
