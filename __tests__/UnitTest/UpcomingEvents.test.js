import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';
import axios from 'axios';
import {baseurl} from '../../src/main/config/authConfig';
import {
  render,
  screen,
  toHaveProp,
  waitFor,
} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import {Events} from '../../src/main/scenes/home/dummydata/Data';
import {UpcomingEvents} from '../../src/main/scenes/home/UpcomingEvents';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <UpcomingEvents />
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

describe('Test Upcoming Event Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@UpcomingEventScreen';
    const testId = getTestData();
    const foundScreen = testId.findByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test FlatList Component', () => {
    const testIdName = '@FlatList';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test flat list data', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@FlatList');
    expect(element).toHaveProp('data', Events);
  });
});
