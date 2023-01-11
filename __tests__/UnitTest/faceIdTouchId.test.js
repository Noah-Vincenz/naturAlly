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
import {FaceIdTouchId} from '../../src/main/scenes/faceIdTouchId/index';
import {GRAY_BLACK, LIGHT_BLACK} from '../../src/main/resources/styles/colours';

const getTestData = () => {
  const mock = jest.fn();
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <FaceIdTouchId />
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

describe('Test FaceId Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@FaceIdScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test heading text', () => {
    const testId = getTestData();
    const text = testId.queryAllByText('FaceID.WelComeHeadingTouchID');
    expect(text).toBeTruthy();
  });

  it('test heading text', () => {
    const testId = getTestData();
    const text = testId.queryAllByText('FaceID.faceIdQue');
    expect(text).toBeTruthy();
  });

  it('test image source', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@ImageBG');
    expect(element).toHaveProp(
      'source',
      require('resources/img/login-background.png'),
    );
  });

  it('test linear bg color', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@LinearBG');
    expect(element).toHaveProp('colors', [4281348144, 4281150508]);
  });

  it('test Button should visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Button');
    expect(element).toBeVisible();
  });

  it('check children of component', () => {
    const tree = render(
      <Provider store={store}>
        <FaceIdTouchId />
      </Provider>,
    );
    expect(tree.toJSON().children.length).toBe(1);
  });
});
