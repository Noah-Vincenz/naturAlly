import React, {useState} from 'react';
import {Text, View, TouchableOpacity} from 'react-native';
import {useSelector} from 'react-redux';
import {getStyles} from './styles';
import {useTranslation} from 'react-i18next';
import {RadioButtonWithTextNew} from '../../../../model/RadioButtons';
import {goalEnum, reCalculateGoalSuggestions} from '../../util/GoalsCalculationUtil';
import {
  getAllPropertyRecommendationData,
  updatePropertyRecommendationData,
} from '../../../../database/DatabaseConfig';

export function ExistingPropertyContracts({navigation, route}) {
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const {nextScreen, sum, pensionSum, showExistingPensionContractsScreen} = route.params;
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

  const executeNavigation = propertyAssetsAreBeingMoved => {
    if (showExistingPensionContractsScreen) {
      navigation.navigate(t('Goals.Screens.ExistingPensionContracts'), {
        nextScreen: nextScreen,
        sum: pensionSum,
        propertyAssetsAreBeingMoved: propertyAssetsAreBeingMoved,
      });
    } else {
      navigation.navigate(nextScreen, {});
    }
  };

  return (
    <View style={styles.mainContainer}>
      <View style={styles.explanationTextView}>
        <Text style={styles.explanationText}>
          {t('Goals.ExistingContracts.existingPropertySavingsExplanationText')}
        </Text>
      </View>
      <Text style={[styles.explanationText, styles.fontSize16]}>
        {t('Goals.ExistingContracts.existingPropertySavingsContractsHeader')}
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
            console.debug('Moving existing property savings into naturAlly');
            const propertyRecommendationData =
              getAllPropertyRecommendationData();
            if (
              propertyRecommendationData &&
              propertyRecommendationData.length > 0
            ) {
              updatePropertyRecommendationData(goalEnum.BALANCE, sum);
            }
            executeNavigation(true);
          } else {
            // update goals calculation with existing property assets set to 0
            console.debug(
              'NOT moving existing property savings into naturAlly - recalculating goals with existing property assets set to 0',
            );
            return reCalculateGoalSuggestions(t, 0, null).then(_ => {
              executeNavigation(false);
            });
          }
        }}>
        <Text style={styles.addAssetButtonText}>{t('done').toUpperCase()}</Text>
      </TouchableOpacity>
    </View>
  );
}
