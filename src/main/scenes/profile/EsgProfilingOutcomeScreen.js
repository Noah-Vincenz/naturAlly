import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {ActivityIndicator, Image, StyleSheet, Text, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {useSelector} from 'react-redux';
import { insertEsgProfile } from '../../database/DatabaseConfig';
import {
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_STANDARD_SMALL,
} from '../../resources/styles/typography';
import {PortfolioCustomPieChart} from '../../util/PortfolioCustomPieChart';
import {getAsyncStorage} from '../../util/StorageHelper';
import {getSymbolUrl} from './util/CalculationUtil';

export function EsgProfilingOutcomeScreen({route, navigation}) {
  const {esgScore, portfolioList} = route.params;
  const [esgProfileMeaning, setEsgProfileMeaning] = useState(null);
  const [symbol, setSymbol] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);

  useEffect(() => {
    console.log('@@portfolioList', typeof esgScore);

    const portfolioListData = portfolioList.map((item, index) =>
      Object.assign(item, {id: index}),
    );
    if (esgScore < 9) {
      setEsgProfileMeaning('RENDITE');
    } else if (esgScore < 17) {
      setEsgProfileMeaning('AUSSCHLUSS');
    } else if (esgScore < 25) {
      setEsgProfileMeaning('ERFOLG');
    } else {
      setEsgProfileMeaning('IMPACT');
    }
    console.log('@@esgProfile', esgProfileMeaning);
    setupInsertData(esgScore, esgProfileMeaning, portfolioListData);
    getAsyncStorage('investorProfile').then(investorProfileFromStorage => {
      setSymbol(getSymbolUrl(investorProfileFromStorage, esgProfileMeaning));
      setLoading(false);
    });
  });

  const setupInsertData = (esgScore, esgProfileMeaning, portfolioList) => {
    const esgProfileObject = {
      esgScore: esgScore,
      esgProfileMeaning: esgProfileMeaning,
      portfolioList: portfolioList,
    };
    try {
      insertEsgProfile(esgProfileObject);
    } catch (error) {
      console.error(`${error}`);
    }
  };

  const getDescription = profile => {
    if (profile == 'RENDITE') return t('Profile.ESG.ESGout.rendite');
    else if (profile == 'AUSSCHLUSS') return t('Profile.ESG.ESGout.ausschluss');
    else if (profile == 'ERFOLG') return t('Profile.ESG.ESGout.erfolg');
    else return t('Profile.ESG.ESGout.standard');
  };

  return (
    <View style={styles.container}>
      {isLoading ? (
        <ActivityIndicator size="large" style={styles.activityIndicator} />
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.outerView}>
            <Text style={styles.textStyle}>
              {t('Profile.ESG.ESGout.successMSG')}
            </Text>
            <View style={styles.profileViewWithSymbolStyle}>
              <View style={styles.profileViewStyle}>
                <Text style={styles.textHeaderNameStyle}>
                  {t('Profile.eSGprofile')}
                </Text>
                <Text style={styles.textHeaderRiskProfileValueStyle}>
                  {t(`Profile.ESG.ESGProfileMeaning.${esgProfileMeaning}`)}
                </Text>
              </View>
              <View style={styles.profileViewStyle}>
                <Text style={styles.textHeaderNameStyle}>
                  {t('Profile.ESG.ESGout.points')}
                </Text>
                <Text style={styles.textHeaderRiskProfileValueStyle}>
                  {esgScore}
                </Text>
              </View>
              <View style={styles.symbolPictureContainer}>
                <Image source={symbol} style={styles.symbolPictureImg} />
              </View>
            </View>
            <Text style={styles.textDescriptionStyle}>
              {getDescription(esgProfileMeaning)}
            </Text>
            <PortfolioCustomPieChart
              data={portfolioList}
              accessor="amount"
              absolute={false}
            />
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    scrollContainer: {
      padding: '2%',
      paddingBottom: '10%',
    },
    outerView: {
      width: '100%',
    },
    activityIndicator: {
      marginTop: '5%',
    },
    profileViewWithSymbolStyle: {
      flexDirection: 'row',
      marginTop: '4%',
    },
    profileViewStyle: {
      flex: 2,
    },
    symbolPictureContainer: {
      flex: 1,
      backgroundColor: 'transparent',
      height: '100%',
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
      color: theme.SECONDARY_TEXT_COLOR,
    },
    textHeaderRiskProfileValueStyle: {
      fontSize: FONT_SIZE_STANDARD_LARGE,
      color: theme.SECONDARY_TEXT_COLOR,
    },
    textStyle: {
      color: theme.SECONDARY_TEXT_COLOR,
      fontSize: FONT_SIZE_STANDARD_SMALL,
    },
    textDescriptionStyle: {
      paddingTop: '2%',
      color: theme.SECONDARY_TEXT_COLOR,
      fontSize: FONT_SIZE_STANDARD_SMALL,
      textAlign: 'justify',
    },
  });
