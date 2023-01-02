import 'react-native-gesture-handler/jestSetup';
import {fireEvent, render} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import { GoalAmountExplanationModalAlertOK, PensionAmountPredictionExplanationModalAlertOK } from '../../src/main/scenes/goals/pension/PensionRecommendationScreenModalAlert';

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

test('test GoalAmountExplanationModalAlertOK should be modal', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
    scrollOffset: '',
  };
  const tree = render(
    <Provider store={store}>
      <GoalAmountExplanationModalAlertOK {...mockedParams} />
    </Provider>,
  );
  console.log('tree.toJSON()', tree.toJSON())
  expect(tree.toJSON().type).toBe('Modal');
});

test('test PensionAmountPredictionExplanationModalAlertOK should be modal', () => {
  const onPressMock = jest.fn();
  const mockedParams = {
    modalAlertEnabled: true,
    setModalAlertEnabled: true,
    scrollOffset: '',
  };
  const tree = render(
    <Provider store={store}>
      <PensionAmountPredictionExplanationModalAlertOK {...mockedParams} />
    </Provider>,
  );
  console.log('tree.toJSON()', tree.toJSON())
  expect(tree.toJSON().type).toBe('Modal');
});
