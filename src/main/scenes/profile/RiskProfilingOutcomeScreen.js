import React, { useEffect, useState, useReducer } from 'react';
import { StyleSheet, Text, View, ActivityIndicator, Image } from 'react-native';
import { FONT_SIZE_SMALL } from 'resources/styles/typography';
import { BLUE_COMMUNICATION, BLUE_COMMUNICATION_DARK, GOLD_IMPACT, GOLD_IMPACT_DARK, GREEN_PROFILE, GREEN_PROFILE_DARK, GREEN_TARGETS, GREEN_TARGETS_DARK, GREY_MEDIUM, ORANGE_RISK, ORANGE_RISK_DARK, RED_FINANCE, YELLOW_SCORE, YELLOW_SCORE_DARK } from '../../resources/styles/colours';
import { FONT_SIZE_LARGE, FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from '../../resources/styles/typography';
import { removeAsyncStorage, setAsyncStorage } from '../../util/StorageHelper';
import { isConservative, isModerate, isModeratelyAggressive, isModeratelyConservative } from './util/RiskProfilingCalculation';

// TODO: calculate SRRI
export function RiskProfilingOutcomeScreen({ route, navigation }) {
  const { timeHorizonScore, riskToleranceScore } = route.params;
  const [investorProfile, setInvestorProfile] = useState(null);
  const [zeroOpaque, setZeroOpaque] = useState(true); // calculate SRRI
  const [oneRiskOpaque, setOneRiskOpaque] = useState(false);
  const [oneSrriOpaque, setOneSrriOpaque] = useState(true); // calculate SRRI
  const [twoRiskOpaque, setTwoRiskOpaque] = useState(false);
  const [twoSrriOpaque, setTwoSrriOpaque] = useState(true); // calculate SRRI
  const [threeRiskOpaque, setThreeRiskOpaque] = useState(false);
  const [threeSrriOpaque, setThreeSrriOpaque] = useState(true); // calculate SRRI
  const [fourRiskOpaque, setFourRiskOpaque] = useState(false);
  const [fourSrriOpaque, setFourSrriOpaque] = useState(true); // calculate SRRI
  const [fiveRiskOpaque, setFiveRiskOpaque] = useState(false);
  const [fiveSrriOpaque, setFiveSrriOpaque] = useState(false); // calculate SRRI
  const [sixOpaque, setSixOpaque] = useState(true); // calculate SRRI

  console.log(`timeHorizonScore = ${timeHorizonScore}`);
  console.log(`riskToleranceScore = ${riskToleranceScore}`);
  
  useEffect(() => {
    if (isConservative(timeHorizonScore, riskToleranceScore)) {
      setTwoRiskOpaque(true);
      setThreeRiskOpaque(true);
      setFourRiskOpaque(true);
      setFiveRiskOpaque(true);
      setInvestorProfile(1);
    } else if (isModeratelyConservative(timeHorizonScore, riskToleranceScore)) {
      setOneRiskOpaque(true);
      setThreeRiskOpaque(true);
      setFourRiskOpaque(true);
      setFiveRiskOpaque(true);
      setInvestorProfile(2);
    } else if (isModerate(timeHorizonScore, riskToleranceScore)) {
      setOneRiskOpaque(true);
      setTwoRiskOpaque(true);
      setFourRiskOpaque(true);
      setFiveRiskOpaque(true);
      setInvestorProfile(3);
    } else if (isModeratelyAggressive(timeHorizonScore, riskToleranceScore)) { 
      setOneRiskOpaque(true);
      setTwoRiskOpaque(true);
      setThreeRiskOpaque(true);
      setFiveRiskOpaque(true);
      setInvestorProfile(4);
    } else { 
      setOneRiskOpaque(true);
      setTwoRiskOpaque(true);
      setThreeRiskOpaque(true);
      setFourRiskOpaque(true);
      setInvestorProfile(5);
    }
    setAsyncStorage('timeHorizonScore', timeHorizonScore);
    setAsyncStorage('riskToleranceScore', riskToleranceScore);
  });
  
  const getDescription = (profile) => {
    if (profile == 1) return 'For investors who seek current income and stability and are less concerned about growth.';
    else if (profile == 2) return 'For investors who seek current income and stability, with modest potential for increase in the value of their investments.';
    else if (profile == 3) return 'For long-term investors who don’t need current income and want some growth potential. Likely to entail some fluctuations in value, but presents less volatility than the overall equity market.';
    else if (profile == 4) return 'For long-term investors who want good growth potential and don’t need current income. Entails a fair amount of volatility, but not as much as a portfolio invested exclusively in equities.';
    else return 'For long-term investors who want high growth potential and don’t need current income. May entail substantial year-to-year volatility in value in exchange for potentially high long-term returns.';
  }

  function getSymbolUrl() {
    if (investorProfile == 1) return require('resources/img/green_profile_triangle.png');
    else if (investorProfile == 2) return require('resources/img/blue_communication_square.png');
    else if (investorProfile == 3) return require('resources/img/gold_impact_circle.png');
    else if (investorProfile == 4) return require('resources/img/yellow_score_semicircle.png');
    else return require('resources/img/orange_risk_triangle.png');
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
              source={getSymbolUrl()}
              style={styles.symbolPictureImg}
            />
          </View>
          {/* <View style={styles.viewHeaderStyle}> */}
            <Text style={styles.textHeaderNameStyle}>Risk Profile:</Text>
            <Text style={styles.textHeaderRiskProfileValueStyle}>{investorProfile} - {getRiskProfileName(investorProfile)}</Text>
          {/* </View> */}
          <View style={styles.profileColourBar}>
            <View style={oneRiskOpaque ? [styles.profileOneRiskBar, styles.opaque] : styles.profileOneRiskBar}/>
            <View style={twoRiskOpaque ? [styles.profileTwoBar, styles.opaque] : styles.profileTwoBar}/>
            <View style={threeRiskOpaque ? [styles.profileThreeBar, styles.opaque] : styles.profileThreeBar}/>
            <View style={fourRiskOpaque ? [styles.profileFourBar, styles.opaque] : styles.profileFourBar}/>
            <View style={fiveRiskOpaque ? [styles.profileFiveRiskBar, styles.opaque] : styles.profileFiveRiskBar}/>
          </View>
          <Text style={styles.textDescriptionStyle}>{getDescription(investorProfile)}</Text>
          <View style={styles.viewHeaderStyle}>
            <Text style={styles.textHeaderNameStyle}>SRRI:</Text>
            <Text style={styles.textHeaderValueStyle}>6</Text>
          </View>
          <View style={styles.profileColourBar}>
            <View style={zeroOpaque ? [styles.profileZeroBar, styles.opaque] : styles.profileZeroBar}/>
            <View style={oneSrriOpaque ? [styles.profileOneSrriBar, styles.opaque] : styles.profileOneSrriBar}/>
            <View style={twoSrriOpaque ? [styles.profileTwoBar, styles.opaque] : styles.profileTwoBar}/>
            <View style={threeSrriOpaque ? [styles.profileThreeBar, styles.opaque] : styles.profileThreeBar}/>
            <View style={fourSrriOpaque ? [styles.profileFourBar, styles.opaque] : styles.profileFourBar}/>
            <View style={fiveSrriOpaque ? [styles.profileFiveSrriBar, styles.opaque] : styles.profileFiveSrriBar}/>
            <View style={sixOpaque ? [styles.profileSixBar, styles.opaque] : styles.profileSixBar}/>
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
    backgroundColor: GREEN_TARGETS,
    flex: 1,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15
  },
  profileOneRiskBar: {
    backgroundColor: GREEN_PROFILE,
    flex: 1,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15
  },
  profileOneSrriBar: {
    backgroundColor: GREEN_PROFILE,
    flex: 1
  },
  profileTwoBar: {
    backgroundColor: BLUE_COMMUNICATION,
    flex: 1
  },
  profileThreeBar: {
    backgroundColor: GOLD_IMPACT,
    flex: 1
  },
  profileFourBar: {
    backgroundColor: YELLOW_SCORE,
    flex: 1,
  },
  profileFiveRiskBar: {
    backgroundColor: ORANGE_RISK,
    flex: 1,
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15
  },
  profileFiveSrriBar: {
    backgroundColor: ORANGE_RISK,
    flex: 1,
  },
  profileSixBar: {
    backgroundColor: RED_FINANCE,
    flex: 1,
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15
  },
  opaque: {
    opacity: 0.35
  }
});