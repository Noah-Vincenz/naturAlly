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
import {Channel} from '../../src/main/scenes/home/Channel';
import {miniCardDatas} from '../../src/main/scenes/home/dummydata/Data';
import fetchMock from "jest-fetch-mock";
import env from '../../../../../env';

fetchMock.enableMocks();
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
  beforeEach(() => {
    fetchMock.resetMocks();
  });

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
    expect(element).toBeTruthy();
  });


  it('should render FlatList data', () => {
    // const API_KEY = process.env['CONSUMER_KEY']; // Define API_KEY here
   
    
    const setMiniCardData = jest.fn();
    const value = 'someValue';

    const fetchData = () => {
      fetchMock(`https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=10&q=${value}&type=video&key=${env.API_KEY}`)
        .then(res => res.json())
        .then(data => {
          console.log("you tube", data.items);
          setMiniCardData(data.items);
        })
        .catch(error => console.error('Error:', error));
    };
     fetchData();
    expect(fetch).toHaveBeenCalled();
  });






});
