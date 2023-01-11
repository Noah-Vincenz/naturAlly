import 'react-native-gesture-handler/jestSetup';
import {fireEvent, render} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import {
  ChangesModal,
  OpenModal,
  OpenModalTwoButton,
  PensionExplanationModalAlertOK,
  PropertyExplanationModalAlertLetsGo,
  SafeExplanationModalAlertLetsGo,
} from '../../src/main/scenes/home/util/GoalsScreenModalAlert';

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

test('test Changes Modal Component', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    navigation: '',
    modalAlertEnabled: true,
    setModalAlertEnabled: false,
    modalAlertNextScreen: '',
  };
  const {getByText, getByTestId} = render(
    <Provider store={store}>
      <ChangesModal {...mockedParams} />
    </Provider>,
  );
  const text = getByText('Goals.changesModalText');
  expect(text).toBeTruthy();
});

test('test Open Modal is visible Component', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    navigation: '',
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
    modalAlertNextScreen: true,
    modalText: '',
    buttonColor: '',
  };
  const tree = render(
    <Provider store={store}>
      <OpenModal {...mockedParams} />
    </Provider>,
  );
  expect(tree.toJSON().props.visible).toBe(true);
});

test('test OpenModalTwoButton should accessibilityViewIsModal', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    navigation: '',
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
    modalAlertNextScreen: '',
    modalText: '',
    buttonColor: '',
    buttonColor1: '',
    headerText: '',
    source: '',
  };
  const tree = render(
    <Provider store={store}>
      <OpenModalTwoButton {...mockedParams} />
    </Provider>,
  );
  expect(tree.toJSON().props.accessibilityViewIsModal).toBe(true);
});

test('test SafeExplanationModalAlertLetsGo child length', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    navigation: '',
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
  };
  const tree = render(
    <Provider store={store}>
      <SafeExplanationModalAlertLetsGo {...mockedParams} />
    </Provider>,
  );
  expect(tree.toJSON().children.length).toBe(1);
});

test('test PropertyExplanationModalAlertLetsGo modal text', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    navigation: '',
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
  };
  const {getByText, getByTestId} = render(
    <Provider store={store}>
      <PropertyExplanationModalAlertLetsGo {...mockedParams} />
    </Provider>,
  );
  const text = getByText('Goals.propertyExplanationModalText');
  expect(text).toBeTruthy();
});

test('test PensionExplanationModalAlertOK modal text', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    navigation: '',
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
  };
  const {getByText, getByTestId} = render(
    <Provider store={store}>
      <PensionExplanationModalAlertOK {...mockedParams} />
    </Provider>,
  );
  const text = getByText('Goals.pensionExplanationModalText');
  expect(text).toBeTruthy();
});
