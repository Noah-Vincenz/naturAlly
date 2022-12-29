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
import {Provider, useSelector} from 'react-redux';
import {store} from '../../src/main/store';
import {ProfileScreen} from '../../src/main/scenes/profile/ProfileScreen';
import realm from '../../src/main/database/DatabaseConfig';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <ProfileScreen />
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

afterAll(() => {
  realm.close();
});

describe('Test profile Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@ProfileScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test profile heading text', () => {
    const testId = getTestData();
    const text = testId.getByTestId('@Profile').children[0];
    expect(text.props.titleName).toBe('Profile');
  });

  it('test Max Mustermann text', () => {
    const testId = getTestData();
    const text = testId.queryAllByText('Max Mustermann');
    expect(text).toBeTruthy();
  });

  it('test linear bg color', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@LinearBG').children[0]
    expect(element).toHaveProp('colors', ["#353a40", "#2B2E33"]);
  });
});
