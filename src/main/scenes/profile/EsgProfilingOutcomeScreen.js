import React, { useEffect, useState, useReducer } from 'react';
import { StyleSheet, Text, View, ActivityIndicator, Image } from 'react-native';
import { BLUE_COMMUNICATION, BLUE_COMMUNICATION_DARK, DARK_BACKGROUND, GOLD_IMPACT, GOLD_IMPACT_DARK, GREEN_PROFILE, GREEN_PROFILE_DARK, GREEN_TARGETS, GREEN_TARGETS_DARK, GREY_MEDIUM, ORANGE_RISK, ORANGE_RISK_DARK, ORANGE_RISK_NEXT_TO_SELECTED, ORANGE_RISK_UNSELECTED, RED_FINANCE, YELLOW_SCORE, YELLOW_SCORE_DARK } from '../../resources/styles/colours';
import { FONT_SIZE_LARGE, FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from '../../resources/styles/typography';
import { removeAsyncStorage, setAsyncStorage } from '../../util/StorageHelper';
import { isConservative, isModerate, isModeratelyAggressive, isModeratelyConservative, isSrri0, isSrri1, isSrri2, isSrri3, isSrri4, isSrri5 } from './util/RiskProfilingCalculation';

// TODO: calculate SRRI
export function EsgProfilingOutcomeScreen({ route, navigation }) {
  const { esgScore } = route.params;
  const [esgProfilePoints, setEsgProfilePoints] = useState(null);
  const [esgProfileMeaning, setEsgProfileMeaning] = useState(null);
  
  console.log(`esgScore = ${esgScore}`);
  
  useEffect(() => {
    if (esgScore < 9) {
      setEsgProfilePoints(4);
      setEsgProfileMeaning("RENDITE");
    }
    else if (esgScore < 17) {
      setEsgProfilePoints(3);
      setEsgProfileMeaning("AUSSCHLUSS");
    }
    else if (esgScore < 25) {
      setEsgProfilePoints(2);
      setEsgProfileMeaning("ERFOLG");
    }
    else {
      setEsgProfilePoints(1);
      setEsgProfileMeaning("IMPACT");
    }
    setAsyncStorage('esgProfilePoints', esgProfilePoints);
    setAsyncStorage('esgProfileMeaning', esgProfileMeaning);
  });

  return (
    <View style={styles.container}>
      {esgProfilePoints == null || esgProfileMeaning == null ? <ActivityIndicator size='large' style={styles.activityIndicator}/> : (
        <View style={styles.outerView}>
          <Text style={styles.textStyle}>Congratulations! You have successfully assessed your ESG profile:</Text>
            <Text style={styles.textHeaderNameStyle}>ESG Profile:</Text>
            <Text style={styles.textHeaderRiskProfileValueStyle}>{esgProfilePoints} - {esgProfileMeaning}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: '3%',
    width: '100%'
  },
  outerView: {
    width: '100%'
  },
  activityIndicator: {
    marginTop: '5%'
  },
  viewHeaderStyle: {
    marginVertical: '3%',
    flexDirection: 'row'
  },
  textHeaderNameStyle: {
    fontSize: FONT_SIZE_STANDARD_LARGE
  },
  textHeaderValueStyle: {
    marginLeft: '2%',
    fontSize: FONT_SIZE_STANDARD_LARGE,
    color: GREY_MEDIUM
  },
  textHeaderRiskProfileValueStyle: {
    fontSize: FONT_SIZE_STANDARD_LARGE,
    color: GREY_MEDIUM,
    marginBottom: '2%'
  },
  textStyle: {
    paddingBottom: '2%',
    color: GREY_MEDIUM,
    fontSize: FONT_SIZE_STANDARD_SMALL
  },
  textDescriptionStyle: {
    paddingVertical: '3%',
    color: GREY_MEDIUM,
    fontSize: FONT_SIZE_STANDARD_SMALL,
    textAlign: 'justify'
  }
});