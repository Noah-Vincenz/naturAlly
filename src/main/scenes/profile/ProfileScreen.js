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
import { Dimensions } from "react-native";

const screenWidth = Dimensions.get("window").width;

export function ProfileScreen({ route, navigation }) {
  // const { investorProfile } = route.params;
  const [investorProfile, setInvestorProfile] = useState(null);
  const [srriProfile, setSrriProfile] = useState(null);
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
    getAsyncStorage('investorProfile')
    .then((investorProfileFromStorage) => {
      setInvestorProfile(investorProfileFromStorage);
      if (investorProfileFromStorage == 1) {
        setOneRiskOpaque(false);
        setTwoRiskOpaque(true);
        setThreeRiskOpaque(true);
        setFourRiskOpaque(true);
        setFiveRiskOpaque(true);
        setInvestorProfile(1);
      } else if (investorProfileFromStorage == 2) {
        setOneRiskOpaque(true);
        setTwoRiskOpaque(false);
        setThreeRiskOpaque(true);
        setFourRiskOpaque(true);
        setFiveRiskOpaque(true);
        setInvestorProfile(2);
      } else if (investorProfileFromStorage == 3) {
        setOneRiskOpaque(true);
        setTwoRiskOpaque(true);
        setThreeRiskOpaque(false);
        setFourRiskOpaque(true);
        setFiveRiskOpaque(true);
        setInvestorProfile(3);
      } else if (investorProfileFromStorage == 4) { 
        setOneRiskOpaque(true);
        setTwoRiskOpaque(true);
        setThreeRiskOpaque(true);
        setFourRiskOpaque(false);
        setFiveRiskOpaque(true);
        setInvestorProfile(4);
      } else if (investorProfileFromStorage != null) {
        setOneRiskOpaque(true);
        setTwoRiskOpaque(true);
        setThreeRiskOpaque(true);
        setFourRiskOpaque(true);
        setFiveRiskOpaque(false);
        setInvestorProfile(5);
      }
      getAsyncStorage('srriProfile')
      .then((srriProfileFromStorage) => {
        if (srriProfileFromStorage == 0) {
          setZeroOpaque(false);
          setOneSrriOpaque(true);
          setTwoSrriOpaque(true);
          setThreeSrriOpaque(true);
          setFourSrriOpaque(true);
          setFiveSrriOpaque(true);
          setSixOpaque(true);
          setSrriProfile(0);
        } else if (srriProfileFromStorage == 1) {
          setZeroOpaque(true);
          setOneSrriOpaque(false);
          setTwoSrriOpaque(true);
          setThreeSrriOpaque(true);
          setFourSrriOpaque(true);
          setFiveSrriOpaque(true);
          setSixOpaque(true);
          setSrriProfile(1);
        } else if (srriProfileFromStorage == 2) {
          setZeroOpaque(true);
          setOneSrriOpaque(true);
          setTwoSrriOpaque(false);
          setThreeSrriOpaque(true);
          setFourSrriOpaque(true);
          setFiveSrriOpaque(true);
          setSixOpaque(true);
          setSrriProfile(2);
        } else if (srriProfileFromStorage == 3) { 
          setZeroOpaque(true);
          setOneSrriOpaque(true);
          setTwoSrriOpaque(true);
          setThreeSrriOpaque(false);
          setFourSrriOpaque(true);
          setFiveSrriOpaque(true);
          setSixOpaque(true);
          setSrriProfile(3);
        } else if (srriProfileFromStorage == 4) { 
          setZeroOpaque(true);
          setOneSrriOpaque(true);
          setTwoSrriOpaque(true);
          setThreeSrriOpaque(true);
          setFourSrriOpaque(false);
          setFiveSrriOpaque(true);
          setSixOpaque(true);
          setSrriProfile(4);
        } else if (srriProfileFromStorage == 5) { 
          setZeroOpaque(true);
          setOneSrriOpaque(true);
          setTwoSrriOpaque(true);
          setThreeSrriOpaque(true);
          setFourSrriOpaque(true);
          setFiveSrriOpaque(false);
          setSixOpaque(true);
          setSrriProfile(5);
        } else if (srriProfileFromStorage != null) { 
          setZeroOpaque(true);
          setOneSrriOpaque(true);
          setTwoSrriOpaque(true);
          setThreeSrriOpaque(true);
          setFourSrriOpaque(true);
          setFiveSrriOpaque(true);
          setSixOpaque(false);
          setSrriProfile(6);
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
          {investorProfile == null || srriProfile == null ? (
            <View style={styles.profileSection}>
              <View style={styles.viewHeaderStyle}>
                <Text style={styles.textHeaderNameStyle}>Risk Profile:</Text>
              </View>
              <View style={styles.viewHeaderStyle}>
                <Text style={styles.textHeaderNameStyle}>SRRI:</Text>
              </View>
              <TouchableOpacity style={styles.assessButton} onPress={() => navigation.navigate('Risk Profiling')}> 
                <Text style={styles.assessButtonText}>Assess</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.profileSection}>
              <View style={styles.viewHeaderStyle}>
                <Text style={styles.textHeaderNameStyle}>Risk Profile:</Text>
              </View>
              <Text style={styles.textHeaderRiskProfileValueStyle}>{investorProfile} - {getRiskProfileName(investorProfile)}</Text>
              <View style={styles.profileColourBar}>
                <View style={oneRiskOpaque ? [styles.profileOneRiskBar, styles.opaque] : styles.profileOneRiskBar}/>
                <View style={twoRiskOpaque ? [styles.profileTwoBar, styles.opaque] : styles.profileTwoBar}/>
                <View style={threeRiskOpaque ? [styles.profileThreeBar, styles.opaque] : styles.profileThreeBar}/>
                <View style={fourRiskOpaque ? [styles.profileFourBar, styles.opaque] : styles.profileFourBar}/>
                <View style={fiveRiskOpaque ? [styles.profileFiveRiskBar, styles.opaque] : styles.profileFiveRiskBar}/>
              </View>
              <View style={styles.viewHeaderStyle}>
                <Text style={styles.textHeaderNameStyle}>SRRI:</Text>
                <Text style={styles.textHeaderValueStyle}>{srriProfile}</Text>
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
              <TouchableOpacity style={styles.assessButton} onPress={() => navigation.navigate('Risk Profiling')}> 
                <Text style={styles.assessButtonText}>Reassess</Text>
              </TouchableOpacity>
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
    borderColor: GREY_DARK,
    borderBottomWidth: 1,
    paddingBottom: 0
  },
  assessButton: {
    alignSelf: 'center',
    borderRadius: 10,
    width: '60%',
    alignItems: 'center',
    marginVertical: screenWidth * 0.04,
  },
  assessButtonText: {
    color: DARK_BACKGROUND,
    fontSize: FONT_SIZE_HEADING
  },
  viewHeaderStyle: {
    marginVertical: screenWidth * 0.01,
    flexDirection: 'row'
  },
  textHeaderNameStyle: {
  },
  textHeaderValueStyle: {
    marginLeft: '2%',
    color: GREY_MEDIUM
  },
  textHeaderRiskProfileValueStyle: {
    color: GREY_MEDIUM,
    marginBottom: '2%'
  },
  profileColourBar: {
    alignSelf: 'center',
    flexDirection: 'row',
    height: screenWidth * 0.08,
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