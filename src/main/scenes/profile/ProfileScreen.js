import React, { useState, useEffect, useCallback, useReducer } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ActivityIndicator, FlatList, RefreshControl, ScrollView } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR } from 'resources/styles/typography';
import { GREY_LIGHT, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import { getAsyncStorage } from 'src/util/StorageHelper';
import { FONT_SIZE_SMALL, FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from '../../resources/styles/typography';
import { BLUE_COMMUNICATION, DARK_BACKGROUND, GOLD_IMPACT, GREEN_PROFILE, GREY_DARK, GREY_EXTRA_DARK, GREY_EXTRA_DARK_2, GREY_MEDIUM, ORANGE_RISK, ORANGE_RISK_DARK, ORANGE_RISK_NEXT_TO_SELECTED, ORANGE_RISK_UNSELECTED, RED_FINANCE, WHITE_DARK, YELLOW_SCORE } from '../../resources/styles/colours';
import { Dimensions } from "react-native";
import { getSymbolUrl } from './util/CalculationUtil'
import { ProfileBar5, ProfileBar7 } from '../../model/ProfileBars';
import { PortfolioCustomPieChart } from '../../util/PortfolioCustomPieChart';

const screenWidth = Dimensions.get("window").width;

export function ProfileScreen({ route, navigation }) {
  // const { investorProfile } = route.params;
  const [investorProfile, setInvestorProfile] = useState(null);
  const [srriProfile, setSrriProfile] = useState(null);
  const [esgProfile, setEsgProfile] = useState(null);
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
  const [portfolioList, setPortfolioList] = useState([]);
  const [isLoading, setLoading] = useState(true);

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
        getAsyncStorage('esgProfile')
        .then((esgProfileFromStorage) => {
          setEsgProfile(esgProfileFromStorage);
          setSymbol(getSymbolUrl(investorProfileFromStorage, esgProfileFromStorage));
          getAsyncStorage('portfolioList')
          .then((portfolioListFromStorage) => {
            if(portfolioListFromStorage != null) {
              setPortfolioList(portfolioListFromStorage);
            }
            setLoading(false);
          });
        });
      });
    }); 
  });

  // 5 (Risk Profile) and 7 (SRRI Profile) classes for risks
  return (
    <View style={styles.container}>
      {isLoading ? <ActivityIndicator size='large' style={styles.activityIndicator}/> : (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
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
                      <Text style={styles.textHeaderNameStyle}>Risiko Profil:</Text>
                    </View>
                    <View style={styles.viewHeaderStyle}>
                      <Text style={styles.textHeaderNameStyle}>SRRI:</Text>
                    </View>
                    <TouchableOpacity style={styles.assessButton} onPress={() => navigation.navigate('Risk Profiling')}> 
                      <Text style={styles.assessButtonText}>Bewerten</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={styles.profileSection}>
                    <View style={styles.viewHeaderStyle}>
                      <Text style={styles.textHeaderNameStyle}>Risiko Profil:</Text>
                    </View>
                    <Text style={styles.textHeaderRiskProfileValueStyle}>{investorProfile} - {getRiskProfileName(investorProfile)}</Text>
                    <ProfileBar5
                      oneColourTone={riskOneColourTone}
                      twoColourTone={riskTwoColourTone}
                      threeColourTone={riskThreeColourTone}
                      fourColourTone={riskFourColourTone}
                      fiveColourTone={riskFiveColourTone}
                    ></ProfileBar5>
                    <View style={styles.viewHeaderStyle}>
                      <Text style={styles.textHeaderNameStyle}>SRRI:</Text>
                      <Text style={styles.textHeaderValueStyle}>{srriProfile}</Text>
                    </View>
                    <ProfileBar7
                      zeroColourTone={srriZeroColourTone}
                      oneColourTone={srriOneColourTone}
                      twoColourTone={srriTwoColourTone}
                      threeColourTone={srriThreeColourTone}
                      fourColourTone={srriFourColourTone}
                      fiveColourTone={srriFiveColourTone}
                      sixColourTone={srriSixColourTone}
                    ></ProfileBar7>
                    <TouchableOpacity style={styles.assessButton} onPress={() => navigation.navigate('Risk Profiling')}> 
                      <Text style={styles.assessButtonText}>Neu bewerten</Text>
                    </TouchableOpacity>
                  </View>
                )}
                {esgProfile == null ? (
                  <View style={styles.profileSection}>
                    <View style={styles.viewHeaderStyle}>
                      <Text style={styles.textHeaderNameStyle}>ESG Profil:</Text>
                    </View>
                    <TouchableOpacity style={styles.assessButton} onPress={() => navigation.navigate('ESG Profiling')}> 
                      <Text style={styles.assessButtonText}>Bewerten</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={styles.profileSection}>
                    <View style={styles.viewHeaderStyle}>
                      <Text style={styles.textHeaderNameStyle}>ESG Profil:</Text>
                      <Text style={styles.textHeaderValueStyle}>{esgProfile}</Text>
                    </View>
                    {portfolioList != null && portfolioList.length > 0 && (
                      <PortfolioCustomPieChart data={portfolioList} accessor='amount' absolute={false} />
                    )}
                    <TouchableOpacity style={styles.assessButton} onPress={() => navigation.navigate('ESG Profiling')}> 
                      <Text style={styles.assessButtonText}>Neu bewerten</Text>
                    </TouchableOpacity>
                  </View>
                )}
            </View>
          </View>
        </ScrollView>
      )}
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
  scrollContainer: {
    paddingBottom: '10%'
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
    width: '70%',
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