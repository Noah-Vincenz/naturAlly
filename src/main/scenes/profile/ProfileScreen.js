import React, { useState, useEffect, useCallback, useReducer } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR } from 'resources/styles/typography';
import { WHITE, SECONDARY, GREEN_TARGETS } from 'resources/styles/colours'
import { GREY_LIGHT, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import { getAsyncStorage } from 'src/util/StorageHelper';
import { getBankAccesses, getPortfolioPositions } from '../../util/BanksApiUtils';
import { FONT_SIZE_SMALL, FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from '../../resources/styles/typography';
import { BLUE_COMMUNICATION, DARK_BACKGROUND, GOLD_IMPACT, GREEN_PROFILE, GREY_DARK, GREY_EXTRA_DARK, GREY_EXTRA_DARK_2, GREY_MEDIUM, ORANGE_RISK, ORANGE_RISK_DARK, ORANGE_RISK_NEXT_TO_SELECTED, ORANGE_RISK_UNSELECTED, RED_FINANCE, WHITE_DARK, YELLOW_SCORE } from '../../resources/styles/colours';
import { isConservative, isModerate, isModeratelyAggressive, isModeratelyConservative } from './util/RiskProfilingCalculation';
import { removeAsyncStorage, setAsyncStorage } from '../../util/StorageHelper';
import { Dimensions } from "react-native";

const screenWidth = Dimensions.get("window").width;

export function ProfileScreen({ route, navigation }) {
  // const { investorProfile } = route.params;
  const [investorProfile, setInvestorProfile] = useState(null);
  const [srriProfile, setSrriProfile] = useState(null);
  const [esgProfilePoints, setEsgProfilePoints] = useState(null);
  const [esgProfileMeaning, setEsgProfileMeaning] = useState(null);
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
  const [esgOneColourTone, setEsgOneColourTone] = useState(1);
  const [esgTwoColourTone, setEsgTwoColourTone] = useState(1);
  const [esgThreeColourTone, setEsgThreeColourTone] = useState(1);
  const [esgFourColourTone, setEsgFourColourTone] = useState(1);
  const [symbol, setSymbol] = useState('');

  useEffect(() => {
    getAsyncStorage('investorProfile')
    .then((investorProfileFromStorage) => {
      setInvestorProfile(investorProfileFromStorage);
      setInvestorProfile(investorProfileFromStorage);
      if (investorProfileFromStorage == 1) {
        setRiskOneColourTone(1);
        setRiskTwoColourTone(2);
        setRiskThreeColourTone(3);
        setRiskFourColourTone(3);
        setRiskFiveColourTone(3);
      } else if (investorProfileFromStorage == 2) {
        setRiskOneColourTone(2);
        setRiskTwoColourTone(1);
        setRiskThreeColourTone(2);
        setRiskFourColourTone(3);
        setRiskFiveColourTone(3);
      } else if (investorProfileFromStorage == 3) {
        setRiskOneColourTone(3);
        setRiskTwoColourTone(2);
        setRiskThreeColourTone(1);
        setRiskFourColourTone(2);
        setRiskFiveColourTone(3);
      } else if (investorProfileFromStorage == 4) { 
        setRiskOneColourTone(3);
        setRiskTwoColourTone(3);
        setRiskThreeColourTone(2);
        setRiskFourColourTone(1);
        setRiskFiveColourTone(2);
      } else if (investorProfileFromStorage != null) {
        setRiskOneColourTone(3);
        setRiskTwoColourTone(3);
        setRiskThreeColourTone(3);
        setRiskFourColourTone(2);
        setRiskFiveColourTone(1);
      }
      getAsyncStorage('srriProfile')
      .then((srriProfileFromStorage) => {
        setSrriProfile(srriProfileFromStorage);
        if (srriProfileFromStorage == 0) {
          setSrriZeroColourTone(1);
          setSrriOneColourTone(2);
          setSrriTwoColourTone(3);
          setSrriThreeColourTone(3);
          setSrriFourColourTone(3);
          setSrriFiveColourTone(3);
          setSrriSixColourTone(3);
        } else if (srriProfileFromStorage == 1) {
          setSrriZeroColourTone(2);
          setSrriOneColourTone(1);
          setSrriTwoColourTone(2);
          setSrriThreeColourTone(3);
          setSrriFourColourTone(3);
          setSrriFiveColourTone(3);
          setSrriSixColourTone(3);
        } else if (srriProfileFromStorage == 2) {
          setSrriZeroColourTone(3);
          setSrriOneColourTone(2);
          setSrriTwoColourTone(1);
          setSrriThreeColourTone(1);
          setSrriFourColourTone(3);
          setSrriFiveColourTone(3);
          setSrriSixColourTone(3);
        } else if (srriProfileFromStorage == 3) { 
          setSrriZeroColourTone(3);
          setSrriOneColourTone(3);
          setSrriTwoColourTone(2);
          setSrriThreeColourTone(1);
          setSrriFourColourTone(2);
          setSrriFiveColourTone(3);
          setSrriSixColourTone(3);
        } else if (srriProfileFromStorage == 4) { 
          setSrriZeroColourTone(3);
          setSrriOneColourTone(3);
          setSrriTwoColourTone(3);
          setSrriThreeColourTone(2);
          setSrriFourColourTone(1);
          setSrriFiveColourTone(2);
          setSrriSixColourTone(3);
        } else if (srriProfileFromStorage == 5) { 
          setSrriZeroColourTone(3);
          setSrriOneColourTone(3);
          setSrriTwoColourTone(3);
          setSrriThreeColourTone(3);
          setSrriFourColourTone(2);
          setSrriFiveColourTone(1);
          setSrriSixColourTone(2);
        } else if (srriProfileFromStorage != null) { 
          setSrriZeroColourTone(3);
          setSrriOneColourTone(3);
          setSrriTwoColourTone(3);
          setSrriThreeColourTone(3);
          setSrriFourColourTone(3);
          setSrriFiveColourTone(2);
          setSrriSixColourTone(1);
        }
        getAsyncStorage('esgProfilePoints')
        .then((esgProfilePointsFromStorage) => {
          setEsgProfilePoints(esgProfilePointsFromStorage);
          if (esgProfilePointsFromStorage == 1) {
            setEsgOneColourTone(1);
            setEsgTwoColourTone(2);
            setEsgThreeColourTone(3);
            setEsgFourColourTone(3);
          } else if (esgProfilePointsFromStorage == 2) {
            setEsgOneColourTone(2);
            setEsgTwoColourTone(1);
            setEsgThreeColourTone(2);
            setEsgFourColourTone(3);
          } else if (esgProfilePointsFromStorage == 3) {
            setEsgOneColourTone(3);
            setEsgTwoColourTone(2);
            setEsgThreeColourTone(1);
            setEsgFourColourTone(2);
          } else if (investorProfileFromStorage != null) {
            setEsgOneColourTone(3);
            setEsgTwoColourTone(3);
            setEsgThreeColourTone(3);
            setEsgFourColourTone(2);
          }
          getAsyncStorage('esgProfileMeaning')
          .then((esgProfileMeaningFromStorage) => {
            setEsgProfileMeaning(esgProfileMeaningFromStorage);
            getAsyncStorage('symbol')
            .then((symbolFromStorage) => {
              setSymbol(symbolFromStorage);
            });
          });
        });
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
        {investorProfile != null && (
          <View style={styles.symbolPictureContainer}> 
            <Image
              source={symbol}
              style={styles.symbolPictureImg}
            />
          </View>
        )}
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
                <View style={[styles.profileOneRiskBar, riskOneColourTone == 1 && styles.selected, riskOneColourTone == 2 && styles.nextToSelected, riskOneColourTone == 3 && styles.unselected]}/>
                <View style={[styles.profileTwoBar, riskTwoColourTone == 1 && styles.selected, riskTwoColourTone == 2 && styles.nextToSelected, riskTwoColourTone == 3 && styles.unselected]}/>
                <View style={[styles.profileThreeBar, riskThreeColourTone == 1 && styles.selected, riskThreeColourTone == 2 && styles.nextToSelected, riskThreeColourTone == 3 && styles.unselected]}/>
                <View style={[styles.profileFourBar, riskFourColourTone == 1 && styles.selected, riskFourColourTone == 2 && styles.nextToSelected, riskFourColourTone == 3 && styles.unselected]}/>
                <View style={[styles.profileFiveRiskBar, riskFiveColourTone == 1 && styles.selected, riskFiveColourTone == 2 && styles.nextToSelected, riskFiveColourTone == 3 && styles.unselected]}/>
              </View>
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
              <TouchableOpacity style={styles.assessButton} onPress={() => navigation.navigate('Risk Profiling')}> 
                <Text style={styles.assessButtonText}>Reassess</Text>
              </TouchableOpacity>
            </View>
          )}
          {esgProfilePoints == null || esgProfileMeaning == null ? (
            <View style={styles.profileSection}>
              <View style={styles.viewHeaderStyle}>
                <Text style={styles.textHeaderNameStyle}>ESG Profile:</Text>
              </View>
              <TouchableOpacity style={styles.assessButton} onPress={() => navigation.navigate('ESG Profiling')}> 
                <Text style={styles.assessButtonText}>Assess</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.profileSection}>
              <View style={styles.viewHeaderStyle}>
                <Text style={styles.textHeaderNameStyle}>ESG Profile:</Text>
                <Text style={styles.textHeaderValueStyle}>{esgProfilePoints} - {esgProfileMeaning}</Text>
              </View>
              <View style={styles.profileColourBar}>
                <View style={[styles.profileZeroBar, esgOneColourTone == 1 && styles.selected, esgOneColourTone == 2 && styles.nextToSelected, esgOneColourTone == 3 && styles.unselected]}/>
                <View style={[styles.profileOneSrriBar, esgTwoColourTone == 1 && styles.selected, esgTwoColourTone == 2 && styles.nextToSelected, esgTwoColourTone == 3 && styles.unselected]}/>
                <View style={[styles.profileTwoBar, esgThreeColourTone == 1 && styles.selected, esgThreeColourTone == 2 && styles.nextToSelected, esgThreeColourTone == 3 && styles.unselected]}/>
                <View style={[styles.profileSixBar, esgFourColourTone == 1 && styles.selected, esgFourColourTone == 2 && styles.nextToSelected, esgFourColourTone == 3 && styles.unselected]}/>
              </View>
              <TouchableOpacity style={styles.assessButton} onPress={() => navigation.navigate('ESG Profiling')}> 
                <Text style={styles.assessButtonText}>Reassess</Text>
              </TouchableOpacity>
            </View>
          )}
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
  symbolPictureContainer: {
    flex: 1,
    backgroundColor: 'transparent',
    height: '70%',
    marginRight: '2%'
  },
  symbolPictureImg: {
    flex: 1,
    width: null,
    height: null,
    resizeMode: 'contain',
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