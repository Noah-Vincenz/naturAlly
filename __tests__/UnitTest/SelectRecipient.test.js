import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';
import axios from 'axios';
import {baseurl} from '../../src/main/config/authConfig';
import {
  fireEvent,
  render,
  screen,
  toHaveProp,
  waitFor,
} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import MakePayment from '../../src/main/scenes/finances/MakePayment';
import SelectRecipient from '../../src/main/scenes/finances/SelectRecipient';
import {GRAY_BLACK} from '../../src/main/resources/styles/colours';

const getTestData = () => {
  const mock = jest.fn();
  const mockedParams = {
    route: {params: {fromAccountInfo: ''}},
    navigation: '',
  };
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <SelectRecipient {...mockedParams} />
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

describe('Test Select Recipient Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@SelectRecipientScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('uses correct icon src', () => {
    const testId = getTestData();
    const element = testId.findAllByTestId('@Icon');
    console.log('element', element);
    waitFor(() => expect(element).toHaveProp('name', 'keyboard-arrow-right'));
  });

  it('test container style', () => {
    const testId = getTestData();
    const text = testId.getByTestId('@Separator');
    expect(text).toHaveStyle({borderBottomWidth: 1, borderColor: GRAY_BLACK});
  });

  it('test Pay someone new text', () => {
    const testId = getTestData();
    const text = testId.findAllByText('Pay someone new');
    expect(text).toBeTruthy();
  });

  it('test IBAN text', () => {
    const testId = getTestData();
    const text = testId.findAllByText('IBAN');
    expect(text).toBeTruthy();
  });

  it('test button should visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Button');
    expect(element).toBeVisible();
  });
});
