import React, { useState, useEffect, useCallback, useReducer } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ActivityIndicator, FlatList, RefreshControl, ScrollView } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR } from 'resources/styles/typography';
import { GREY_LIGHT, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import { getAsyncStorage } from 'src/util/StorageHelper';
import { FONT_SIZE_LARGE, FONT_SIZE_SMALL, FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from '../../resources/styles/typography';
import { BLUE_COMMUNICATION, DARK_BACKGROUND, GOLD_IMPACT, GREEN_PROFILE, GREY_DARK, GREY_EXTRA_DARK, GREY_EXTRA_DARK_2, GREY_MEDIUM, ORANGE_RISK, ORANGE_RISK_DARK, ORANGE_RISK_NEXT_TO_SELECTED, ORANGE_RISK_UNSELECTED, RED_FINANCE, WHITE_DARK, YELLOW_SCORE } from '../../resources/styles/colours';
import { Dimensions } from "react-native";
import { getSymbolUrl } from './util/CalculationUtil'
import { ProfileBar5, ProfileBar7 } from '../../model/ProfileBars';
import { PortfolioCustomPieChart } from '../../util/PortfolioCustomPieChart';
import { useTranslation } from 'react-i18next';
import { useSelector,useDispatch } from 'react-redux';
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
  const { t } = useTranslation();
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);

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

  const getRiskProfileName = (number) => {
  
    if (number == 1) return t("Profile.Risk.RiskOut.ProfileTypes.n1");
    else if (number == 2) return t("Profile.Risk.RiskOut.ProfileTypes.n2");
    else if (number == 3) return t("Profile.Risk.RiskOut.ProfileTypes.n3");
    else if (number == 4) return t("Profile.Risk.RiskOut.ProfileTypes.n4");
    else return t("Profile.Risk.RiskOut.ProfileTypes.n5");
  }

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
                      <Text style={styles.textHeaderNameStyle}>{t("Profile.riskProfile")}</Text>
                    </View>
                    <View style={styles.viewHeaderStyle}>
                      <Text style={styles.textHeaderNameStyle}>{t("Profile.sRRIprofile")}</Text>
                    </View>
                    <TouchableOpacity style={styles.assessButton} onPress={() => navigation.navigate('Risk Profiling')}> 
                      <Text style={styles.assessButtonText}>{t("Profile.evalBTN")}</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={styles.profileSection}>
                    <View style={styles.viewHeaderStyle}>
                      <Text style={styles.textHeaderNameStyle}>{t("Profile.riskProfile")}</Text>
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
                      <Text style={styles.textHeaderNameStyle}>{t("Profile.sRRIprofile")}</Text>
                    </View>
                    <Text style={styles.textHeaderRiskProfileValueStyle}>{srriProfile}</Text>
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
                      <Text style={styles.assessButtonText}>{t("Profile.newEvalBTN")}</Text>
                    </TouchableOpacity>
                  </View>
                )}
                {esgProfile == null ? (
                  <View style={styles.profileSection}>
                    <View style={styles.viewHeaderStyle}>
                      <Text style={styles.textHeaderNameStyle}>{t("Profile.eSGprofile")}</Text>
                    </View>
                    <TouchableOpacity style={styles.assessButton} onPress={() => navigation.navigate('ESG Profiling')}> 
                      <Text style={styles.assessButtonText}>{t("Profile.evalBTN")}</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={styles.profileSection}>
                    <View style={styles.viewHeaderStyle}>
                      <Text style={styles.textHeaderNameStyle}>{t("Profile.eSGprofile")}</Text>
                      <Text style={styles.textHeaderValueStyle}>{t(`Profile.ESG.ESGProfileMeaning.${esgProfile}`)}</Text>
                    </View>
                    {portfolioList != null && portfolioList.length > 0 && (
                      <PortfolioCustomPieChart data={portfolioList} accessor='amount' absolute={false} />
                    )}
                    <TouchableOpacity style={styles.assessButton} onPress={() => navigation.navigate('ESG Profiling')}> 
                      <Text style={styles.assessButtonText}>{t("Profile.newEvalBTN")}</Text>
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

const getStyles = (theme)=>StyleSheet.create({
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
    //height: '10%',
    backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
    borderColor: theme.PRIMARY_BORDER_COLOR,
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
    color: theme.PRIMARY_TEXT_COLOR
  },
  job: {
    color: theme.SECONDARY_TEXT_COLOR,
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
    color: theme.PRIMARY_TEXT_COLOR,
  },
  middleContainer: {
    padding: '2%',
  },
  profileSection: {
    borderColor: theme.PRIMARY_BORDER_COLOR,
    borderBottomWidth: 1,
    paddingBottom: 0
  },
  assessButton: {
    alignSelf: 'center',
    borderRadius: 10,
    width: '60%',
    alignItems: 'center',
    marginVertical: screenWidth * 0.05,
    backgroundColor:theme.PRIMARY_BUTTON_COLOR
  },
  assessButtonText: {
    color: theme.BUTTON_TEXT_COLOR,
    fontSize: FONT_SIZE_LARGE
  },
  viewHeaderStyle: {
    marginVertical: screenWidth * 0.01,
    flexDirection: 'row'
  },
  textHeaderNameStyle: {
    color: theme.PRIMARY_TEXT_COLOR
  },
  textHeaderValueStyle: {
    marginLeft: '2%',
    color: theme.PRIMARY_TEXT_COLOR
  },
  textHeaderRiskProfileValueStyle: {
    color: theme.PRIMARY_TEXT_COLOR,
    marginBottom: '2%'
  }
});