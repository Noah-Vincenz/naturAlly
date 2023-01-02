import 'react-native-gesture-handler/jestSetup';
import {fireEvent, render} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import {calculateGoalSuggestions, reCalculateGoalSuggestions} from '../../src/main/scenes/goals/util/GoalsCalculationUtil';
import {useTranslation} from 'react-i18next';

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

const getData = () => {
  const {t} = useTranslation();
  return t;
};

test('test calculateGoalSuggestions', async () => {
  const result = await calculateGoalSuggestions(getData());
  expect(result).toBeFalsy();
});

test('test reCalculateGoalSuggestions', async () => {
  const result = await reCalculateGoalSuggestions(getData(), null, null)
  expect(result).toBeFalsy();
});
