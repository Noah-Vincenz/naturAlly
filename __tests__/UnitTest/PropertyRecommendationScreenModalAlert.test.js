import 'react-native-gesture-handler/jestSetup';
import {fireEvent, render} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import { CapitalExplanationModalAlertOK, PropertyMeasureExplanationModalAlertOK, PropertyPensionExplanationModalAlertOK } from '../../src/main/scenes/goals/property/PropertyRecommendationScreenModalAlert';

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

test('test PropertyPensionExplanationModalAlertOK should be modal', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
    scrollOffset: '',
  };
  const tree = render(
    <Provider store={store}>
      <PropertyPensionExplanationModalAlertOK {...mockedParams} />
    </Provider>,
  );
  console.log('tree.toJSON()', tree.toJSON())
  expect(tree.toJSON().type).toBe('Modal');
});

test('test PropertyMeasureExplanationModalAlertOK should be modal', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
    scrollOffset: '',
  };
  const tree = render(
    <Provider store={store}>
      <PropertyMeasureExplanationModalAlertOK {...mockedParams} />
    </Provider>,
  );
  console.log('tree.toJSON()', tree.toJSON())
  expect(tree.toJSON().type).toBe('Modal');
});

test('test CapitalExplanationModalAlertOK should be modal', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
    scrollOffset: '',
  };
  const tree = render(
    <Provider store={store}>
      <CapitalExplanationModalAlertOK {...mockedParams} />
    </Provider>,
  );
  console.log('tree.toJSON()', tree.toJSON())
  expect(tree.toJSON().type).toBe('Modal');
});
