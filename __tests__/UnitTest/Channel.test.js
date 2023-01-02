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
import {HomeScreen} from '../../src/main/scenes/home/Home';
import {Channel} from '../../src/main/scenes/home/Channel';
import {Videosdata} from '../../src/main/scenes/home/dummydata/Data';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <Channel />
    </Provider>,
  ));
};

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

jest.mock('react-native-dynamic-search-bar', () => jest.fn());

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

describe('Test Channel Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@ChannelScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test search bar source', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Channel').children[0];
    expect(element).toHaveProp('cancelIconColor', '#FFFFFF');
  });

  it('test FlatList should visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@FlatList');
    expect(element).toBeVisible();
  });

  it('test FlatList data', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@TestFlatList');
    expect(element).toHaveProp('data', Videosdata);
  });
});
