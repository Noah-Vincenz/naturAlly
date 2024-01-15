import React, {useState} from 'react';
import {Text, View, TouchableOpacity} from 'react-native';
import {useSelector} from 'react-redux';
import {getStyles} from './styles';
import {useTranslation} from 'react-i18next';
import {RadioButtonWithTextNew} from '../../../../model/RadioButtons';
import {
  goalEnum,
  reCalculateGoalSuggestions,
} from '../../util/GoalsCalculationUtil';
import {
  getAllPensionRecommendationData,
  updatePensionRecommendationData,
  updatePropertyRecommendationData,
} from '../../../../database/DatabaseConfig';

export function ExistingPensionContracts({navigation, route}) {
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const {nextScreen, sum, propertyAssetsAreBeingMoved} = route.params;
  const [moveIntoNaturAlly, setMoveIntoNaturAlly] = useState(true);
  const [howToContinueList, setHowToContinueList] = useState([
    {
      id: 1,
      name: t('Goals.ExistingContracts.moveIntoNaturAllySolution'),
      selected: true,
    },
    {
      id: 2,
      name: t('Goals.ExistingContracts.continueAsBefore'),
      selected: false,
    },
  ]);

  const onRadioBtnClick = item => {
    let updatedState = howToContinueList.map(it =>
      it.id === item.id ? {...it, selected: true} : {...it, selected: false},
    );
    setHowToContinueList(updatedState);
    if (item.id === 1) {
      setMoveIntoNaturAlly(true);
    } else {
      setMoveIntoNaturAlly(false);
    }
  };

  const executeNavigation = () => {
    navigation.navigate(nextScreen, {});
  };

  return (
    <View style={styles.mainContainer}>
      <View style={styles.explanationTextView}>
        <Text style={styles.explanationText}>
          {t('Goals.ExistingContracts.existingPensionSavingsExplanationText')}
        </Text>
      </View>
      <Text style={[styles.explanationText, styles.fontSize16]}>
        {t('Goals.ExistingContracts.existingPensionSavingsContractsHeader')}
      </Text>

      <View style={styles.block}>
        {howToContinueList.map(item => (
          <RadioButtonWithTextNew
            onPress={() => onRadioBtnClick(item)}
            selected={item.selected}
            colour="mars"
            key={item.id}>
            {item.name}
          </RadioButtonWithTextNew>
        ))}
      </View>
      <TouchableOpacity
        style={styles.buttonView}
        onPress={() => {
          if (moveIntoNaturAlly === true) {
            console.debug('Moving existing pension savings into naturAlly');
            const pensionRecommendationData = getAllPensionRecommendationData();
            if (
              pensionRecommendationData &&
              pensionRecommendationData.length > 0
            ) {
              updatePensionRecommendationData(
                goalEnum.BALANCE,
                Number(sum.toFixed(2)),
              );
              // recalc monthly contribution
              const pensionRecommendationDataFromStorage =
                pensionRecommendationData[0];
              const goalDate =
                pensionRecommendationDataFromStorage[goalEnum.GOAL_DATE];
              const goalAmount =
                pensionRecommendationDataFromStorage[goalEnum.CAPITAL_REQUIRED];
              const daysUntilGoalPension = calculateDaysUntilGoal(goalDate);
              const gapPension = goalAmount - sum; // TODO: disregarding gap requiredCapitalPension and toFillPension here, see GoalsCalculationUtil
              const savingsRateDailyPension = Number(
                twoDecimals(gapPension / daysUntilGoalPension),
              );
              const savingsRateMonthlyPension = Number(
                twoDecimals(savingsRateDailyPension * 365) / 12,
              );
              updatePensionRecommendationData(
                goalEnum.SAVINGS_RATE_MONTHLY,
                Number(savingsRateMonthlyPension.toFixed(2)),
              );
            }
            executeNavigation();
          } else {
            // update goals calculation with existing pension assets set to 0
            console.debug(
              'NOT moving existing pension savings into naturAlly - recalculating goals with existing pension assets set to 0',
            );
            if (!propertyAssetsAreBeingMoved) {
              console.debug(
                'property assets are also not being moved into naturAlly - recalculating goals with existing pension assets set to 0 and existing property assets set to 0',
              );
            }
            return reCalculateGoalSuggestions(
              t,
              propertyAssetsAreBeingMoved ? null : 0,
              0,
            ).then(_ => {
              executeNavigation();
            });
          }
        }}>
        <Text style={styles.addAssetButtonText}>{t('done').toUpperCase()}</Text>
      </TouchableOpacity>
    </View>
  );
}

const calculateDaysUntilGoal = goalDate => {
  const oneDay = 24 * 60 * 60 * 1000; // hours*minutes*seconds*milliseconds
  return Math.round(Math.abs((goalDate - Date.now()) / oneDay));
};

const twoDecimals = num => {
  return (Math.round(num * 100) / 100).toFixed(2);
};
