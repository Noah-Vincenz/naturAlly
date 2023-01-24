import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';
import axios from 'axios';
import { baseurl } from '../../src/main/config/authConfig';
import {
  fireEvent,
  render,
  screen,
  toHaveProp,
} from '@testing-library/react-native';
import { Provider, useSelector } from 'react-redux';
import { store } from '../../src/main/store';
import { OptimiseProfileScreen } from '../../src/main/scenes/profile/OptimiseProfileScreen';

jest.mock('@react-native-clipboard/clipboard', () => jest.fn());

const getTestData = () => {
  const mock = jest.fn();

  return ({ getByText, getByTestId } = render(
    <Provider store={store}>
      <OptimiseProfileScreen />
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
        changeLanguage: () => new Promise(() => { }),
      },
    };
  },
}));

describe('Test Optimize profile Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@OptimizeProfile';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test heading text', () => {
    const testId = getTestData();
    const text = testId.getByTestId('@Optimize').children[0];
    expect(text.props.titleName).toBe('naturAlly');
  });

  it('test Optimize Profile text', () => {
    const testId = getTestData();
    const text = testId.queryAllByText('SProfile.OptimiseProfile.header');
    expect(text).toBeTruthy();
  });

  it('test image source', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Image');
    expect(element).toHaveProp('source', require('resources/img/copy.png'));
  });

  it('test linear bg color', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@LinearBG');
    expect(element).toHaveProp('colors', [4281480505, 4280690471, 4279045389]);
  });

  it('test Button should visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Button');
    expect(element).toBeVisible();
  });
});
