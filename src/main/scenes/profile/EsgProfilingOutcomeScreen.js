import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {ActivityIndicator, Image, StyleSheet, Text, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {useSelector} from 'react-redux';
import {
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_STANDARD_SMALL,
} from '../../resources/styles/typography';
import {PortfolioCustomPieChart} from '../../util/PortfolioCustomPieChart';
import {getAsyncStorage, setAsyncStorage} from '../../util/StorageHelper';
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

    AsyncStorage.setItem('esgProfilingScore', esgScore + '');
    AsyncStorage.getItem('esgProfilingScore').then(esgScore => {
      console.log('Get Risk Score', JSON.parse(esgScore));
    });

    // setAsyncStorage('esgProfilingScore', esgScore + '');
    setAsyncStorage('portfolioList', portfolioList).then(_ => {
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
      setAsyncStorage('esgProfile', esgProfileMeaning).then(() => {
        getAsyncStorage('investorProfile').then(investorProfileFromStorage => {
          setSymbol(
            getSymbolUrl(investorProfileFromStorage, esgProfileMeaning),
          );
          setLoading(false);
        });
      });
    });
  });

  const getDescription = profile => {
    if (profile == 'RENDITE') return t('Profile.ESG.ESGout.rendite');
    //`WOW, beeindruckend! ${esgScore} Punkte. Veränderung hat bei Dir höchste Priorität. Mit deinen Anlagen sorgst du für den grösstmöglichen Impact den du mit naturAlly beeinflussen kannst. Das Erreichen der 17 UN-Ziele für nachhaltige Entwicklung hat bei dir den höchsten Stellenwert und Du legst besonders Wert auf die Sektoren BLI und BLUB. Ein beeindruckendes ESG-Profil, weiter so! Gemeinsam schaffen wir Veränderung!`;
    else if (profile == 'AUSSCHLUSS') return t('Profile.ESG.ESGout.ausschluss');
    //`Überzeugend! ${esgScore} Punkte. Du leistest einen wichtigen Beitrag zur Veränderung. Grosser Impact und das Erreichen der 17 UN-Ziele für nachhaltige Entwicklung haben bei dir einen hohen Stellenwert. Vor allem die Sektoren BLI und BLUB stechen nach der Befragung in deinem ESG-Profil hervor. Mach weiter so, zusammen schaffen wir Veränderung!`;
    else if (profile == 'ERFOLG') return t('Profile.ESG.ESGout.erfolg');
    //`Klasse! Du vertrittst Werte und setzt dich für das Erreichen der 17 UN-Ziele für nachhaltige Entwicklung ein. Vor allem die Sektoren BLI und BLUB stechen nach deiner Befragung in deinem ESG-Profil hervor. Du bist Teil einer Bewegung in eine nachhaltige Zukunft.`;
    else return t('Profile.ESG.ESGout.standard'); //`Willkommen! Du bist Teil einer Bewegung in eine nachhaltige Zukunft. Wir freuen uns sehr, dass Du dabei bist. Auch wenn Du relativ wenig Wert auf einzelne Werte setzt, bist du ein wichtiger Teil unserer Bewegung. Dein Geld ist Teil des Weges in eine nachhaltigere Zukunft.`;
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
