import React, { useEffect, useState, useReducer } from 'react';
import { StyleSheet, Text, View, ActivityIndicator, Image } from 'react-native';
import { BLUE_COMMUNICATION, BLUE_COMMUNICATION_DARK, DARK_BACKGROUND, GOLD_IMPACT, GOLD_IMPACT_DARK, GREEN_PROFILE, GREEN_PROFILE_DARK, GREEN_TARGETS, GREEN_TARGETS_DARK, GREY_MEDIUM, ORANGE_RISK, ORANGE_RISK_DARK, ORANGE_RISK_NEXT_TO_SELECTED, ORANGE_RISK_UNSELECTED, RED_FINANCE, YELLOW_SCORE, YELLOW_SCORE_DARK } from '../../resources/styles/colours';
import { FONT_SIZE_LARGE, FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from '../../resources/styles/typography';
import { removeAsyncStorage, setAsyncStorage } from '../../util/StorageHelper';
import { isConservative, isModerate, isModeratelyAggressive, isModeratelyConservative, isSrri0, isSrri1, isSrri2, isSrri3, isSrri4, isSrri5 } from './util/RiskProfilingCalculation';

// TODO: calculate SRRI
export function RiskProfilingOutcomeScreen({ route, navigation }) {
  const { timeHorizonScore, riskToleranceScore } = route.params;
  const [investorProfile, setInvestorProfile] = useState(null);
  const [srriProfile, setSrriProfile] = useState(null);
  const [riskOneColourTone, setRiskOneColourTone] = useState(1);
  const [riskTwoColourTone, setRiskTwoColourTone] = useState(1);
  const [riskThreeColourTone, setRiskThreeColourTone] = useState(1);
  const [riskFourColourTone, setRiskFourColourTone] = useState(1);
  const [riskFiveColourTone, setRiskFiveColourTone] = useState(1);
  const [srriZeroColourTone, setSrriZeroColourTone] = useState(1);
  const [srriOneColourTone, setSrriOneColourTone] = useState(1);
  const [srriTwoColourTone, setSrriTwoColourTone] = useState(1);
  const [srriThreeColourTone, setSrriThreeColourTone] = useState(1);
  const [srriFourColourTone, setSrriFourColourTone] = useState(1);
  const [srriFiveColourTone, setSrriFiveColourTone] = useState(1);
  const [srriSixColourTone, setSrriSixColourTone] = useState(1);
  const [symbol, setSymbol] = useState(null);

  console.log(`timeHorizonScore = ${timeHorizonScore}`);
  console.log(`riskToleranceScore = ${riskToleranceScore}`);
  
  useEffect(() => {
    if (isConservative(timeHorizonScore, riskToleranceScore)) {
      setRiskOneColourTone(1);
      setRiskTwoColourTone(2);
      setRiskThreeColourTone(3);
      setRiskFourColourTone(3);
      setRiskFiveColourTone(3);
      setInvestorProfile(1);
      setSymbol(require('resources/img/formen/risiko/dreieck-originalorange.png'));
    } else if (isModeratelyConservative(timeHorizonScore, riskToleranceScore)) {
      setRiskOneColourTone(2);
      setRiskTwoColourTone(1);
      setRiskThreeColourTone(2);
      setRiskFourColourTone(3);
      setRiskFiveColourTone(3);
      setInvestorProfile(2);
      setSymbol(require('resources/img/formen/risiko/kreis-originalorange.png'));
    } else if (isModerate(timeHorizonScore, riskToleranceScore)) {
      setRiskOneColourTone(3);
      setRiskTwoColourTone(2);
      setRiskThreeColourTone(1);
      setRiskFourColourTone(2);
      setRiskFiveColourTone(3);
      setInvestorProfile(3);
      setSymbol(require('resources/img/formen/risiko/parallelogramm-originalorange.png'));
    } else if (isModeratelyAggressive(timeHorizonScore, riskToleranceScore)) { 
      setRiskOneColourTone(3);
      setRiskTwoColourTone(3);
      setRiskThreeColourTone(2);
      setRiskFourColourTone(1);
      setRiskFiveColourTone(2);
      setInvestorProfile(4);
      setSymbol(require('resources/img/formen/risiko/quadrat-originalorange.png'));
    } else { 
      setRiskOneColourTone(3);
      setRiskTwoColourTone(3);
      setRiskThreeColourTone(3);
      setRiskFourColourTone(2);
      setRiskFiveColourTone(1);
      setInvestorProfile(5);
      setSymbol(require('resources/img/formen/risiko/rechtwinkel-dreieck-originalorange.png'));
    }
    if (isSrri0(timeHorizonScore, riskToleranceScore)) {
      setSrriZeroColourTone(1);
      setSrriOneColourTone(2);
      setSrriTwoColourTone(3);
      setSrriThreeColourTone(3);
      setSrriFourColourTone(3);
      setSrriFiveColourTone(3);
      setSrriSixColourTone(3);
      setSrriProfile(0);
    } else if (isSrri1(timeHorizonScore, riskToleranceScore)) {
      setSrriZeroColourTone(2);
      setSrriOneColourTone(1);
      setSrriTwoColourTone(2);
      setSrriThreeColourTone(3);
      setSrriFourColourTone(3);
      setSrriFiveColourTone(3);
      setSrriSixColourTone(3);
      setSrriProfile(1);
    } else if (isSrri2(timeHorizonScore, riskToleranceScore)) {
      setSrriZeroColourTone(3);
      setSrriOneColourTone(2);
      setSrriTwoColourTone(1);
      setSrriThreeColourTone(1);
      setSrriFourColourTone(3);
      setSrriFiveColourTone(3);
      setSrriSixColourTone(3);
      setSrriProfile(2);
    } else if (isSrri3(timeHorizonScore, riskToleranceScore)) { 
      setSrriZeroColourTone(3);
      setSrriOneColourTone(3);
      setSrriTwoColourTone(2);
      setSrriThreeColourTone(1);
      setSrriFourColourTone(2);
      setSrriFiveColourTone(3);
      setSrriSixColourTone(3);
      setSrriProfile(3);
    } else if (isSrri4(timeHorizonScore, riskToleranceScore)) { 
      setSrriZeroColourTone(3);
      setSrriOneColourTone(3);
      setSrriTwoColourTone(3);
      setSrriThreeColourTone(2);
      setSrriFourColourTone(1);
      setSrriFiveColourTone(2);
      setSrriSixColourTone(3);
      setSrriProfile(4);
     } else if (isSrri5(timeHorizonScore, riskToleranceScore)) { 
      setSrriZeroColourTone(3);
      setSrriOneColourTone(3);
      setSrriTwoColourTone(3);
      setSrriThreeColourTone(3);
      setSrriFourColourTone(2);
      setSrriFiveColourTone(1);
      setSrriSixColourTone(2);
      setSrriProfile(5);
    } else { 
      setSrriZeroColourTone(3);
      setSrriOneColourTone(3);
      setSrriTwoColourTone(3);
      setSrriThreeColourTone(3);
      setSrriFourColourTone(3);
      setSrriFiveColourTone(2);
      setSrriSixColourTone(1);
      setSrriProfile(6);
    }
    setAsyncStorage('investorProfile', investorProfile)
    .then(_ => {
      setAsyncStorage('srriProfile', srriProfile)
      .then(_ => {
        getAsyncStorage('esgProfile')
        .then((esgProfileFromStorage) => {
          setSymbol(getSymbolUrl(investorProfile, esgProfileFromStorage))
          .then(_ => {
            return;
          });
        });
      });
    });
  });
  
  const getDescription = (profile) => {
    if (profile == 1) return 'For investors who seek current income and stability and are less concerned about growth.';
    else if (profile == 2) return 'For investors who seek current income and stability, with modest potential for increase in the value of their investments.';
    else if (profile == 3) return 'For long-term investors who don’t need current income and want some growth potential. Likely to entail some fluctuations in value, but presents less volatility than the overall equity market.';
    else if (profile == 4) return 'For long-term investors who want good growth potential and don’t need current income. Entails a fair amount of volatility, but not as much as a portfolio invested exclusively in equities.';
    else return 'For long-term investors who want high growth potential and don’t need current income. May entail substantial year-to-year volatility in value in exchange for potentially high long-term returns.';
  }

  const getRiskProfileName = (number) => {
    if (number == 1) return 'Conservative';
    else if (number == 2) return 'Moderatively Conservative';
    else if (number == 3) return 'Moderate';
    else if (number == 4) return 'Moderately Aggressive';
    else return 'Aggressive';
  }

  return (
    <View style={styles.container}>
      {investorProfile == null ? <ActivityIndicator size='large' style={styles.activityIndicator}/> : (
        <View style={styles.outerView}>
          <Text style={styles.textStyle}>Congratulations! You have successfully assessed your risk profile:</Text>
          <View style={styles.symbolPictureContainer}> 
            <Image
              source={symbol}
              style={styles.symbolPictureImg}
            />
          </View>
          <Text style={styles.textHeaderNameStyle}>Risk Profile:</Text>
          <Text style={styles.textHeaderRiskProfileValueStyle}>{investorProfile} - {getRiskProfileName(investorProfile)}</Text>
          <View style={styles.profileColourBar}>
            <View style={[styles.profileOneRiskBar, riskOneColourTone == 1 && styles.selected, riskOneColourTone == 2 && styles.nextToSelected, riskOneColourTone == 3 && styles.unselected]}/>
            <View style={[styles.profileTwoBar, riskTwoColourTone == 1 && styles.selected, riskTwoColourTone == 2 && styles.nextToSelected, riskTwoColourTone == 3 && styles.unselected]}/>
            <View style={[styles.profileThreeBar, riskThreeColourTone == 1 && styles.selected, riskThreeColourTone == 2 && styles.nextToSelected, riskThreeColourTone == 3 && styles.unselected]}/>
            <View style={[styles.profileFourBar, riskFourColourTone == 1 && styles.selected, riskFourColourTone == 2 && styles.nextToSelected, riskFourColourTone == 3 && styles.unselected]}/>
            <View style={[styles.profileFiveRiskBar, riskFiveColourTone == 1 && styles.selected, riskFiveColourTone == 2 && styles.nextToSelected, riskFiveColourTone == 3 && styles.unselected]}/>
          </View>
          <Text style={styles.textDescriptionStyle}>{getDescription(investorProfile)}</Text>
          <View style={styles.viewHeaderStyle}>
            <Text style={styles.textHeaderNameStyle}>SRRI:</Text>
            <Text style={styles.textHeaderValueStyle}>{srriProfile}</Text>
          </View>
          <View style={styles.profileColourBar}>
            <View style={[styles.profileZeroBar, srriZeroColourTone == 1 && styles.selected, srriZeroColourTone == 2 && styles.nextToSelected, srriZeroColourTone == 3 && styles.unselected]}/>
            <View style={[styles.profileOneSrriBar, srriOneColourTone == 1 && styles.selected, srriOneColourTone == 2 && styles.nextToSelected, srriOneColourTone == 3 && styles.unselected]}/>
            <View style={[styles.profileTwoBar, srriTwoColourTone == 1 && styles.selected, srriTwoColourTone == 2 && styles.nextToSelected, srriTwoColourTone == 3 && styles.unselected]}/>
            <View style={[styles.profileThreeBar, srriThreeColourTone == 1 && styles.selected, srriThreeColourTone == 2 && styles.nextToSelected, srriThreeColourTone == 3 && styles.unselected]}/>
            <View style={[styles.profileFourBar, srriFourColourTone == 1 && styles.selected, srriFourColourTone == 2 && styles.nextToSelected, srriFourColourTone == 3 && styles.unselected]}/>
            <View style={[styles.profileFiveSrriBar, srriFiveColourTone == 1 && styles.selected, srriFiveColourTone == 2 && styles.nextToSelected, srriFiveColourTone == 3 && styles.unselected]}/>
            <View style={[styles.profileSixBar, srriSixColourTone == 1 && styles.selected, srriSixColourTone == 2 && styles.nextToSelected, srriSixColourTone == 3 && styles.unselected]}/>
          </View>
          <Text style={styles.textDescriptionStyle}>{getDescription(investorProfile)}</Text>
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
  symbolPictureContainer: {
    backgroundColor: 'transparent',
    height: '20%',
  },
  symbolPictureImg: {
    flex: 1,
    width: null,
    height: null,
    resizeMode: 'contain',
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
  },
  profileColourBar: {
    alignSelf: 'center',
    flexDirection: 'row',
    height: '5%',
    width: '80%'
  },
  profileZeroBar: {
    flex: 1,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
    borderRightWidth: 1,
    borderRightColor: DARK_BACKGROUND
  },
  profileOneRiskBar: {
    flex: 1,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
    borderRightWidth: 1,
    borderRightColor: DARK_BACKGROUND
  },
  profileOneSrriBar: {
    flex: 1,
    borderRightWidth: 1,
    borderRightColor: DARK_BACKGROUND,
    borderLeftWidth: 1,
    borderLeftColor: DARK_BACKGROUND
  },
  profileTwoBar: {
    flex: 1,
    borderRightWidth: 1,
    borderRightColor: DARK_BACKGROUND,
    borderLeftWidth: 1,
    borderLeftColor: DARK_BACKGROUND
  },
  profileThreeBar: {
    flex: 1,
    borderRightWidth: 1,
    borderRightColor: DARK_BACKGROUND,
    borderLeftWidth: 1,
    borderLeftColor: DARK_BACKGROUND
  },
  profileFourBar: {
    flex: 1,
    borderRightWidth: 1,
    borderRightColor: DARK_BACKGROUND,
    borderLeftWidth: 1,
    borderLeftColor: DARK_BACKGROUND
  },
  profileFiveRiskBar: {
    flex: 1,
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
    borderLeftWidth: 1,
    borderLeftColor: DARK_BACKGROUND
  },
  profileFiveSrriBar: {
    flex: 1,
    borderRightWidth: 1,
    borderRightColor: DARK_BACKGROUND,
    borderLeftWidth: 1,
    borderLeftColor: DARK_BACKGROUND
  },
  profileSixBar: {
    flex: 1,
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
    borderLeftWidth: 1,
    borderLeftColor: DARK_BACKGROUND
  },
  selected: {
    backgroundColor: ORANGE_RISK
  },
  nextToSelected: {
    backgroundColor: ORANGE_RISK_NEXT_TO_SELECTED
  },
  unselected: {
    backgroundColor: ORANGE_RISK_UNSELECTED
  }
});