import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {ActivityIndicator, Image, StyleSheet, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import {ProfileBar5, ProfileBar7} from '../../model/ProfileBars';
import {
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_STANDARD_SMALL,
} from '../../resources/styles/typography';
import {getAsyncStorage} from '../../util/StorageHelper';
import {getSymbolUrl} from './util/CalculationUtil';
import {
  isConservative,
  isModerate,
  isModeratelyAggressive,
  isModeratelyConservative,
  isSrri0,
  isSrri1,
  isSrri2,
  isSrri3,
  isSrri4,
  isSrri5,
} from './util/RiskProfilingCalculation';
import {insertRiskProfile} from '../../database/DatabaseConfig';

export function RiskProfilingOutcomeScreen({route, navigation}) {
  const {timeHorizonScore, riskToleranceScore} = route.params;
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
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);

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
      setSymbol(
        require('resources/img/formen/risiko/dreieck-originalorange.png'),
      );
    } else if (isModeratelyConservative(timeHorizonScore, riskToleranceScore)) {
      setRiskOneColourTone(2);
      setRiskTwoColourTone(1);
      setRiskThreeColourTone(2);
      setRiskFourColourTone(3);
      setRiskFiveColourTone(3);
      setInvestorProfile(2);
      setSymbol(
        require('resources/img/formen/risiko/kreis-originalorange.png'),
      );
    } else if (isModerate(timeHorizonScore, riskToleranceScore)) {
      setRiskOneColourTone(3);
      setRiskTwoColourTone(2);
      setRiskThreeColourTone(1);
      setRiskFourColourTone(2);
      setRiskFiveColourTone(3);
      setInvestorProfile(3);
      setSymbol(
        require('resources/img/formen/risiko/parallelogramm-originalorange.png'),
      );
    } else if (isModeratelyAggressive(timeHorizonScore, riskToleranceScore)) {
      setRiskOneColourTone(3);
      setRiskTwoColourTone(3);
      setRiskThreeColourTone(2);
      setRiskFourColourTone(1);
      setRiskFiveColourTone(2);
      setInvestorProfile(4);
      setSymbol(
        require('resources/img/formen/risiko/quadrat-originalorange.png'),
      );
    } else {
      setRiskOneColourTone(3);
      setRiskTwoColourTone(3);
      setRiskThreeColourTone(3);
      setRiskFourColourTone(2);
      setRiskFiveColourTone(1);
      setInvestorProfile(5);
      setSymbol(
        require('resources/img/formen/risiko/rechtwinkel-dreieck-originalorange.png'),
      );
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
    console.log('@@investorProfile', investorProfile);
      insertRiskData(investorProfile, srriProfile, timeHorizonScore);
      console.log('@@srriProfile', srriProfile);
        getAsyncStorage('esgProfile').then(esgProfileFromStorage => {
          setSymbol(getSymbolUrl(investorProfile, esgProfileFromStorage)).then(
            _ => {
              return;
            },
          );
        });
      // });
    // });
  }, [timeHorizonScore, riskToleranceScore, investorProfile, srriProfile]);

  const insertRiskData = (investorProfile, srriProfile, riskProfilingScore) => {
    const riskProfileObject = {
      investorProfile: investorProfile,
      srriProfile: srriProfile,
      riskProfilingScore:riskProfilingScore,
    };
    try {
      insertRiskProfile(riskProfileObject);
    } catch (error) {
      console.error(`${error}`);
    }
  };

  const getDescription = profile => {
    if (profile == 1) return t('Profile.Risk.RiskOut.ProfileTypes.t1');
    //'For investors who seek current income and stability and are less concerned about growth.';
    else if (profile == 2) return t('Profile.Risk.RiskOut.ProfileTypes.t2');
    //'For investors who seek current income and stability, with modest potential for increase in the value of their investments.';
    else if (profile == 3) return t('Profile.Risk.RiskOut.ProfileTypes.t3');
    //'For long-term investors who don’t need current income and want some growth potential. Likely to entail some fluctuations in value, but presents less volatility than the overall equity market.';
    else if (profile == 4) return t('Profile.Risk.RiskOut.ProfileTypes.t4');
    //'For long-term investors who want good growth potential and don’t need current income. Entails a fair amount of volatility, but not as much as a portfolio invested exclusively in equities.';
    else return t('Profile.Risk.RiskOut.ProfileTypes.t5'); //'For long-term investors who want high growth potential and don’t need current income. May entail substantial year-to-year volatility in value in exchange for potentially high long-term returns.';
  };

  const getRiskProfileName = number => {
    if (number == 1)
      return t('Profile.Risk.RiskOut.ProfileTypes.n1'); //'Conservative';
    else if (number == 2) return t('Profile.Risk.RiskOut.ProfileTypes.n2');
    //'Moderatively Conservative';
    else if (number == 3)
      return t('Profile.Risk.RiskOut.ProfileTypes.n3'); //'Moderate';
    else if (number == 4) return t('Profile.Risk.RiskOut.ProfileTypes.n4');
    //'Moderately Aggressive';
    else return t('Profile.Risk.RiskOut.ProfileTypes.n5'); //'Aggressive';
  };

  return (
    <View style={styles.container}>
      {investorProfile == null ? (
        <ActivityIndicator size="large" style={styles.activityIndicator} />
      ) : (
        <View style={styles.outerView}>
          <Text style={styles.textStyle}>
            {t('Profile.Risk.RiskOut.successMSG')}
          </Text>
          <View style={styles.symbolPictureContainer}>
            <Image source={symbol} style={styles.symbolPictureImg} />
          </View>
          <Text style={styles.textHeaderNameStyle}>
            {t('Profile.riskProfile')}
          </Text>
          <Text style={styles.textHeaderRiskProfileValueStyle}>
            {investorProfile} - {getRiskProfileName(investorProfile)}
          </Text>
          <ProfileBar5
            oneColourTone={riskOneColourTone}
            twoColourTone={riskTwoColourTone}
            threeColourTone={riskThreeColourTone}
            fourColourTone={riskFourColourTone}
            fiveColourTone={riskFiveColourTone}></ProfileBar5>
          <Text style={styles.textDescriptionStyle}>
            {getDescription(investorProfile)}
          </Text>
          <View style={styles.viewHeaderStyle}>
            <Text style={styles.textHeaderNameStyle}>
              {t('Profile.sRRIprofile')}
            </Text>
            <Text style={styles.textHeaderValueStyle}>{srriProfile}</Text>
          </View>
          <ProfileBar7
            zeroColourTone={srriZeroColourTone}
            oneColourTone={srriOneColourTone}
            twoColourTone={srriTwoColourTone}
            threeColourTone={srriThreeColourTone}
            fourColourTone={srriFourColourTone}
            fiveColourTone={srriFiveColourTone}
            sixColourTone={srriSixColourTone}></ProfileBar7>
          <Text style={styles.textDescriptionStyle}>
            {getDescription(investorProfile)}
          </Text>
        </View>
      )}
    </View>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      padding: '3%',
      width: '100%',
    },
    outerView: {
      width: '100%',
    },
    activityIndicator: {
      marginTop: '5%',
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
      flexDirection: 'row',
    },
    textHeaderNameStyle: {
      fontSize: FONT_SIZE_STANDARD_LARGE,
      color: theme.PRIMARY_TEXT_COLOR,
    },
    textHeaderValueStyle: {
      marginLeft: '2%',
      fontSize: FONT_SIZE_STANDARD_LARGE,
      color: theme.PRIMARY_TEXT_COLOR,
    },
    textHeaderRiskProfileValueStyle: {
      fontSize: FONT_SIZE_STANDARD_LARGE,
      color: theme.PRIMARY_TEXT_COLOR,
      marginBottom: '2%',
    },
    textStyle: {
      paddingBottom: '2%',
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_STANDARD_SMALL,
    },
    textDescriptionStyle: {
      paddingVertical: '3%',
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_STANDARD_SMALL,
      textAlign: 'justify',
    },
  });
