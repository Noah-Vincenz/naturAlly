import React, { useState, useEffect, useCallback, useReducer } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR } from 'resources/styles/typography';
import { WHITE, SECONDARY, GREEN_TARGETS } from 'resources/styles/colours'
import { GREY_LIGHT, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import { getAsyncStorage } from 'src/util/StorageHelper';
import { getBankAccesses, getPortfolioPositions } from '../../util/BanksApiUtils';
import { FONT_SIZE_SMALL, FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from '../../resources/styles/typography';
import { BLUE_COMMUNICATION, DARK_BACKGROUND, GOLD_IMPACT, GREEN_PROFILE, GREY_DARK, GREY_EXTRA_DARK, GREY_EXTRA_DARK_2, GREY_MEDIUM, ORANGE_RISK, RED_FINANCE, YELLOW_SCORE } from '../../resources/styles/colours';
import { isConservative, isModerate, isModeratelyAggressive, isModeratelyConservative } from './util/RiskProfilingCalculation';
import { removeAsyncStorage, setAsyncStorage } from '../../util/StorageHelper';

export function ProfileScreen({ route, navigation }) {
  // const { investorProfile } = route.params;
  const [investorProfile, setInvestorProfile] = useState(null);
  const [timeHorizonScore, setTimeHorizonScore] = useState(null);
  const [riskToleranceScore, setRiskToleranceScore] = useState(null);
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

  useEffect(() => {
    getAsyncStorage('timeHorizonScore')
    .then((timeHorizonScoreFromStorage) => {
      setTimeHorizonScore(timeHorizonScoreFromStorage);
      getAsyncStorage('riskToleranceScore')
      .then((riskToleranceScoreFromStorage) => {
        setRiskToleranceScore(riskToleranceScoreFromStorage);
        if (isConservative(timeHorizonScoreFromStorage, riskToleranceScoreFromStorage)) {
          setOneRiskOpaque(false);
          setTwoRiskOpaque(true);
          setThreeRiskOpaque(true);
          setFourRiskOpaque(true);
          setFiveRiskOpaque(true);
          setInvestorProfile(1);
        } else if (isModeratelyConservative(timeHorizonScoreFromStorage, riskToleranceScoreFromStorage)) {
          setOneRiskOpaque(true);
          setTwoRiskOpaque(false);
          setThreeRiskOpaque(true);
          setFourRiskOpaque(true);
          setFiveRiskOpaque(true);
          setInvestorProfile(2);
        } else if (isModerate(timeHorizonScoreFromStorage, riskToleranceScoreFromStorage)) {
          setOneRiskOpaque(true);
          setTwoRiskOpaque(true);
          setThreeRiskOpaque(false);
          setFourRiskOpaque(true);
          setFiveRiskOpaque(true);
          setInvestorProfile(3);
        } else if (isModeratelyAggressive(timeHorizonScoreFromStorage, riskToleranceScoreFromStorage)) { 
          setOneRiskOpaque(true);
          setTwoRiskOpaque(true);
          setThreeRiskOpaque(true);
          setFourRiskOpaque(false);
          setFiveRiskOpaque(true);
          setInvestorProfile(4);
        } else { 
          setOneRiskOpaque(true);
          setTwoRiskOpaque(true);
          setThreeRiskOpaque(true);
          setFourRiskOpaque(true);
          setFiveRiskOpaque(false);
          setInvestorProfile(5);
        }
      });
    }); 
  });

  // 5 (Risk Profile) and 7 (SRRI Profile) classes for risks
  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <TouchableOpacity style={styles.profilePictureContainer}> 
          <Image
            source={require('resources/img/profile-icon.png')}
            style={styles.profilePictureImg}
          />
        </TouchableOpacity>
        <View style={styles.nameContainer}>
          <Text style={styles.name}>Max Mustermann</Text>
          <Text style={styles.job}>Software Engineer</Text>
        </View>
      </View>
      <View style={styles.middleContainer}>
        <View style={styles.profileSection}>
          <Text style={styles.textHeaderNameStyle}>Risk Profile:</Text>
          {timeHorizonScore == null || riskToleranceScore == null ? (
              <TouchableOpacity style={styles.assessButton} onPress={() => navigation.navigate('Risk Profiling')}> 
                <Text style={styles.assessButtonText}>Assess</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.riskProfileContainer}>
                <Text style={styles.textHeaderRiskProfileValueStyle}>{investorProfile} - {getRiskProfileName(investorProfile)}</Text>
                <View style={styles.profileColourBarTop}>
                  <View style={oneRiskOpaque ? [styles.profileOneRiskBar, styles.opaque] : styles.profileOneRiskBar}/>
                  <View style={twoRiskOpaque ? [styles.profileTwoBar, styles.opaque] : styles.profileTwoBar}/>
                  <View style={threeRiskOpaque ? [styles.profileThreeBar, styles.opaque] : styles.profileThreeBar}/>
                  <View style={fourRiskOpaque ? [styles.profileFourBar, styles.opaque] : styles.profileFourBar}/>
                  <View style={fiveRiskOpaque ? [styles.profileFiveRiskBar, styles.opaque] : styles.profileFiveRiskBar}/>
                </View>
                <TouchableOpacity style={styles.assessButton} onPress={() => navigation.navigate('Risk Profiling')}> 
                  <Text style={styles.assessButtonText}>Reassess</Text>
                </TouchableOpacity>
              </View>
          )}
        </View>
        {timeHorizonScore != null && riskToleranceScore != null && (
          <View style={styles.profileSection}>
            <View style={styles.viewHeaderStyle}>
              <Text style={styles.textHeaderNameStyle}>SRRI:</Text>
              <Text style={styles.textHeaderValueStyle}>6</Text>
            </View>
            <View style={styles.profileColourBarMiddle}>
              <View style={zeroOpaque ? [styles.profileZeroBar, styles.opaque] : styles.profileZeroBar}/>
              <View style={oneSrriOpaque ? [styles.profileOneSrriBar, styles.opaque] : styles.profileOneSrriBar}/>
              <View style={twoSrriOpaque ? [styles.profileTwoBar, styles.opaque] : styles.profileTwoBar}/>
              <View style={threeSrriOpaque ? [styles.profileThreeBar, styles.opaque] : styles.profileThreeBar}/>
              <View style={fourSrriOpaque ? [styles.profileFourBar, styles.opaque] : styles.profileFourBar}/>
              <View style={fiveSrriOpaque ? [styles.profileFiveSrriBar, styles.opaque] : styles.profileFiveSrriBar}/>
              <View style={sixOpaque ? [styles.profileSixBar, styles.opaque] : styles.profileSixBar}/>
            </View>
          </View>
        )}
        <View style={styles.profileSection}>
          <View style={styles.viewHeaderStyle}>
            <Text style={styles.textHeaderNameStyle}>ESG Profile:</Text>
          </View>
          <TouchableOpacity style={styles.assessButton} onPress={() => navigation.navigate('Risk Profiling')}> 
            <Text style={styles.assessButtonText}>Assess</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const getRiskProfileName = (number) => {
  if (number == 1) return 'Conservative';
  else if (number == 2) return 'Moderatively Conservative';
  else if (number == 3) return 'Moderate';
  else if (number == 4) return 'Moderately Aggressive';
  else return 'Aggressive';
}

const styles = StyleSheet.create({
  container: {
      flex: 1,
  },
  topContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    height: '10%',
    backgroundColor: GREY_EXTRA_DARK,
    borderColor: GREY_DARK,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  profilePictureContainer: {
    flex: 1,
    backgroundColor: 'transparent',
    height: '100%',
    padding: '1%'
  },
  profilePictureImg: {
    flex: 1,
    width: null,
    height: null,
    resizeMode: 'contain',
  },
  nameContainer: {
    flex: 4,
    width: '100%',
    alignItems: 'flex-start',
    paddingLeft: '2%'
  },
  name: {
    color: GREY_EXTRA_LIGHT
  },
  job: {
    color: GREY_MEDIUM,
    fontSize: FONT_SIZE_STANDARD_SMALL
  },
  riskProfile: {
    color: GREY_LIGHT,
  },
  middleContainer: {
    padding: '2%',
  },
  profileSection: {
    height: '30%'
  },
  assessButton: {
    alignSelf: 'center',
    borderRadius: 10,
    width: '60%',
    alignContent: 'center',
    alignItems: 'center',
    marginTop: '5%'
  },
  assessButtonText: {
    color: DARK_BACKGROUND,
    fontSize: FONT_SIZE_HEADING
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
  profileColourBarTop: {
    alignSelf: 'center',
    flexDirection: 'row',
    height: '20%',
    width: '80%'
  },
  profileColourBarMiddle: {
    alignSelf: 'center',
    flexDirection: 'row',
    height: '15%',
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
    opacity: 0.15
  }
});