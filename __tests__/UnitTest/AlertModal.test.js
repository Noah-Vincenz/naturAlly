import 'react-native-gesture-handler/jestSetup';
import {fireEvent, render} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import {
  SingleButtonAlertModalLetsGo,
  SingleButtonAlertModalOKLarge,
  SingleButtonAlertModalOKSmall,
  SingleButtonAlertModalWelcomeLarge,
  TwoButtonAlertGoalModal,
  TwoButtonAlertModal,
  TwoButtonAlertModalSupporter,
  TwoButtonChangeRecommendationAlertModalDateTimePicker,
  TwoButtonChangeRecommendationAlertModalFocus,
  TwoButtonChangeRecommendationAlertModalSlider,
} from '../../src/main/util/AlertModal';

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

test('test TwoButtonAlertModal should be modal', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    navigation: '',
    modalText: '',
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
    modalAlertNextScreen: '',
    modalAlertIntermediaryScreen: '',
  };
  const tree = render(
    <Provider store={store}>
      <TwoButtonAlertModal {...mockedParams} />
    </Provider>,
  );
  expect(tree.toJSON().type).toBe('Modal');
});

test('test TwoButtonAlertModal no text', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    navigation: '',
    modalText: '',
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
    modalAlertNextScreen: '',
    modalAlertIntermediaryScreen: '',
  };
  const tree = render(
    <Provider store={store}>
      <TwoButtonAlertModal {...mockedParams} />
    </Provider>,
  );
  expect(tree.getByText('Goals.GoalScreen.no')).toBeTruthy();
});

test('test TwoButtonAlertGoalModal should be visible', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    navigation: '',
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
  };
  const tree = render(
    <Provider store={store}>
      <TwoButtonAlertGoalModal {...mockedParams} />
    </Provider>,
  );
  expect(tree.toJSON().props.visible).toBe(true);
});

test('test TwoButtonAlertGoalModal should have button', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    navigation: '',
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
  };
  const tree = render(
    <Provider store={store}>
      <TwoButtonAlertGoalModal {...mockedParams} />
    </Provider>,
  );
  const element = tree.getByTestId('@Button');
  expect(element).toBeTruthy();
});

test('test TwoButtonChangeRecommendationAlertModalFocus pointerEvents', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
    focusTextInput: '',
  };
  const tree = render(
    <Provider store={store}>
      <TwoButtonChangeRecommendationAlertModalFocus {...mockedParams} />
    </Provider>,
  );
  expect(tree.toJSON().props.pointerEvents).toBe('box-none');
});

test('test TwoButtonChangeRecommendationAlertModalDateTimePicker should visible', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
    slidersToBeEnabledFunctions: true,
    onDateChangeFunction: true,
    onDateChangeParam1: '',
    onDateChangeParam2: '',
    setChangeAlertAlreadyDisplayedFunction: '',
    scrollOffset: '',
  };
  const tree = render(
    <Provider store={store}>
      <TwoButtonChangeRecommendationAlertModalDateTimePicker
        {...mockedParams}
      />
    </Provider>,
  );
  expect(tree.toJSON().props.visible).toBe(true);
});

test('test changeRecommendationWarningText text', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
    slidersToBeEnabledFunctions: true,
    onDateChangeFunction: true,
    onDateChangeParam1: '',
    onDateChangeParam2: '',
    setChangeAlertAlreadyDisplayedFunction: '',
    scrollOffset: '',
  };
  const {getByText} = render(
    <Provider store={store}>
      <TwoButtonChangeRecommendationAlertModalDateTimePicker
        {...mockedParams}
      />
    </Provider>,
  );
  const text = getByText('Goals.changeRecommendationWarningText');
  expect(text).toBeTruthy();
});

test('test TwoButtonChangeRecommendationAlertModalSlider text', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
    slidersToBeEnabledFunctions: true,
    onDateChangeFunction: true,
    onDateChangeParam1: '',
    onDateChangeParam2: '',
    setChangeAlertAlreadyDisplayedFunction: '',
    scrollOffset: '',
  };
  const {getByText} = render(
    <Provider store={store}>
      <TwoButtonChangeRecommendationAlertModalSlider {...mockedParams} />
    </Provider>,
  );
  const text = getByText('Goals.changeRecommendationWarningText');
  expect(text).toBeTruthy();
});

test('test SingleButtonAlertModalLetsGo should visible', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
    slidersToBeEnabledFunctions: true,
    onDateChangeFunction: true,
    onDateChangeParam1: '',
    onDateChangeParam2: '',
    setChangeAlertAlreadyDisplayedFunction: '',
    scrollOffset: '',
  };
  const tree = render(
    <Provider store={store}>
      <SingleButtonAlertModalLetsGo {...mockedParams} />
    </Provider>,
  );
  expect(tree.toJSON().props.visible).toBe(true);
});

test('test SingleButtonAlertModalOKSmall should have accessibilityViewIsModal', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    modalText: '',
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
  };
  const tree = render(
    <Provider store={store}>
      <SingleButtonAlertModalOKSmall {...mockedParams} />
    </Provider>,
  );
  expect(tree.toJSON().props.accessibilityViewIsModal).toBe(true);
});

test('test SingleButtonAlertModalOKLarge should view', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    modalText: '',
    modalAlertEnabled: false,
    setModalAlertEnabled: false,
    scrollOffset: '',
    isFromMercury: false,
    navigation: '',
  };
  const tree = render(
    <Provider store={store}>
      <SingleButtonAlertModalOKLarge {...mockedParams} />
    </Provider>,
  );
  expect(tree.toJSON().type).toBe('View');
});

test('test SingleButtonAlertModalWelcomeLarge should view', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    modalText: '',
    modalAlertEnabled: false,
    setModalAlertEnabled: false,
    scrollOffset: '',
    isFromMercury: false,
    navigation: '',
  };
  const tree = render(
    <Provider store={store}>
      <SingleButtonAlertModalWelcomeLarge {...mockedParams} />
    </Provider>,
  );
  console.log('tree.toJSON().props', tree.toJSON());
  expect(tree.toJSON().type).toBe('View');
});

test('test TwoButtonAlertModalSupporter should view', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    modalText: '',
    modalAlertEnabled: false,
    setModalAlertEnabled: false,
    buttonColor: '',
    buttonColor1: '',
    headerText: '',
    navigation: '',
  };
  const tree = render(
    <Provider store={store}>
      <TwoButtonAlertModalSupporter {...mockedParams} />
    </Provider>,
  );
  expect(tree.toJSON().type).toBe('View');
});
