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
import {CompleteProfileQueAnsScreen} from '../../src/main/scenes/profile/CompleteProfileQueAnsScreen';
import realm from '../../src/main/database/DatabaseConfig';

const getTestData = () => {
  const mock = jest.fn();

  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <CompleteProfileQueAnsScreen />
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

describe('Test Complete Profile Q&A Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@CompleteProfile';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test heading text', () => {
    const testId = getTestData();
    const text = testId.getByTestId('@CompleteProfileHeader').children[0];
    expect(text.props.titleName).toBe('naturAlly');
  });

  it('test complete profile text', () => {
    const testId = getTestData();
    const text = testId.queryAllByText(
      'Profile.CompleteProfile.complete_your_profile',
    );
    expect(text).toBeTruthy();
  });

  it('test back btn text', () => {
    const testId = getTestData();
    const text = testId.queryAllByText('Profile.Risk.backBTN');
    expect(text).toBeTruthy();
  });

  it('test save btn text', () => {
    const testId = getTestData();
    const text = testId.queryAllByText('Profile.Risk.saveBTN');
    expect(text).toBeTruthy();
  });

  it('test save btn text', () => {
    const testId = getTestData();
    const text = testId.queryAllByText('Profile.Risk.nextBTN');
    expect(text).toBeTruthy();
  });

  it('uses correct image src', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@CompleteProfileHeader').children[0];
    expect(element.props.leftImage).toBe(
      require('../../resources/img/ic-back.png'),
    );
  });

  it('uses rightFirstImage correct image src', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@CompleteProfileHeader').children[0];
    expect(element.props.rightFirstImage).toBe(
      require('../../resources/img/ic-chat.png'),
    );
  });

  it('test flat list data', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@FlatListId');
    expect(element).toHaveProp('data', [1, 2, 3, 4, 5]);
  });
});
