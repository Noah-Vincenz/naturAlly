import React, { useEffect, useState, useReducer } from 'react';
import { StyleSheet, Text, View, ActivityIndicator, Image } from 'react-native';
import { BLUE_COMMUNICATION, BLUE_COMMUNICATION_DARK, DARK_BACKGROUND, GOLD_IMPACT, GOLD_IMPACT_DARK, GREEN_PROFILE, GREEN_PROFILE_DARK, GREEN_TARGETS, GREEN_TARGETS_DARK, GREY_MEDIUM, ORANGE_RISK, ORANGE_RISK_DARK, ORANGE_RISK_NEXT_TO_SELECTED, ORANGE_RISK_UNSELECTED, RED_FINANCE, YELLOW_SCORE, YELLOW_SCORE_DARK } from '../../resources/styles/colours';
import { FONT_SIZE_LARGE, FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from '../../resources/styles/typography';
import { getAsyncStorage, removeAsyncStorage, setAsyncStorage } from '../../util/StorageHelper';
import { isConservative, isModerate, isModeratelyAggressive, isModeratelyConservative, isSrri0, isSrri1, isSrri2, isSrri3, isSrri4, isSrri5 } from './util/RiskProfilingCalculation';

// TODO: calculate SRRI
export function EsgProfilingOutcomeScreen({ route, navigation }) {
  const { esgScore } = route.params;
  const [esgProfilePoints, setEsgProfilePoints] = useState(null);
  const [esgProfileMeaning, setEsgProfileMeaning] = useState(null);
  const [esgOneColourTone, setEsgOneColourTone] = useState(1);
  const [esgTwoColourTone, setEsgTwoColourTone] = useState(1);
  const [esgThreeColourTone, setEsgThreeColourTone] = useState(1);
  const [esgFourColourTone, setEsgFourColourTone] = useState(1);
  const [symbol, setSymbol] = useState('');
  
  console.log(`esgScore = ${esgScore}`);
  
  useEffect(() => {
    if (esgScore < 9) {
      setEsgOneColourTone(1);
      setEsgTwoColourTone(2);
      setEsgThreeColourTone(3);
      setEsgFourColourTone(3);
      setEsgProfilePoints(4);
      setEsgProfileMeaning("RENDITE");
    }
    else if (esgScore < 17) {
      setEsgOneColourTone(2);
      setEsgTwoColourTone(1);
      setEsgThreeColourTone(2);
      setEsgFourColourTone(3);
      setEsgProfilePoints(3);
      setEsgProfileMeaning("AUSSCHLUSS");
    }
    else if (esgScore < 25) {
      setEsgOneColourTone(3);
      setEsgTwoColourTone(2);
      setEsgThreeColourTone(1);
      setEsgFourColourTone(2);
      setEsgProfilePoints(2);
      setEsgProfileMeaning("ERFOLG");
    }
    else {
      setEsgOneColourTone(3);
      setEsgTwoColourTone(3);
      setEsgThreeColourTone(2);
      setEsgFourColourTone(1);
      setEsgProfilePoints(1);
      setEsgProfileMeaning("IMPACT");
    }
    setAsyncStorage('esgProfilePoints', esgProfilePoints)
    .then(_ => {
      setAsyncStorage('esgProfileMeaning', esgProfileMeaning)
      .then(_ => {
        getAsyncStorage('investorProfile')
        .then((investorProfileFromStorage) => {
          if (investorProfileFromStorage == 1) {
            if (esgProfilePoints == 1) {
              setSymbol(require('resources/img/formen/esg/dreieck-originalgold.png'));
            } else if (esgProfilePoints == 2) {
              setSymbol(require('resources/img/formen/esg/dreieck-originalgelb.png'));
            } else if (esgProfilePoints == 3) {
              setSymbol(require('resources/img/formen/esg/dreieck-originalblau.png'));
            } else {
              setSymbol(require('resources/img/formen/esg/dreieck-originalgruen.png'));
            }
          } else if (investorProfileFromStorage == 4) {
            if (esgProfilePoints == 1) {
              setSymbol(require('resources/img/formen/esg/kreis-originalgold.png'));
            } else if (esgProfilePoints == 2) {
              setSymbol(require('resources/img/formen/esg/kreis-originalgelb.png'));
            } else if (esgProfilePoints == 3) {
              setSymbol(require('resources/img/formen/esg/kreis-originalblau.png'));
            } else {
              setSymbol(require('resources/img/formen/esg/kreis-originalgruen.png'));
            }
          } else if (investorProfileFromStorage == 3) {
            if (esgProfilePoints == 1) {
              setSymbol(require('resources/img/formen/esg/parallelogramm-originalgold.png'));
            } else if (esgProfilePoints == 2) {
              setSymbol(require('resources/img/formen/esg/parallelogramm-originalgelb.png'));
            } else if (esgProfilePoints == 3) {
              setSymbol(require('resources/img/formen/esg/parallelogramm-originalblau.png'));
            } else {
              setSymbol(require('resources/img/formen/esg/parallelogramm-originalgruen.png'));
            }
          } else if (investorProfileFromStorage == 4) {
            if (esgProfilePoints == 1) {
              setSymbol(require('resources/img/formen/esg/quadrat-originalgold.png'));
            } else if (esgProfilePoints == 2) {
              setSymbol(require('resources/img/formen/esg/quadrat-originalgelb.png'));
            } else if (esgProfilePoints == 3) {
              setSymbol(require('resources/img/formen/esg/quadrat-originalblau.png'));
            } else {
              setSymbol(require('resources/img/formen/esg/quadrat-originalgruen.png'));
            }
          } else { // 5
            if (esgProfilePoints == 1) {
              setSymbol(require('resources/img/formen/esg/rechtwinkel-dreieck-originalgold.png'));
            } else if (esgProfilePoints == 2) {
              setSymbol(require('resources/img/formen/esg/rechtwinkel-dreieck-originalgelb.png'));
            } else if (esgProfilePoints == 3) {
              setSymbol(require('resources/img/formen/esg/rechtwinkel-dreieck-originalblau.png'));
            } else {
              setSymbol(require('resources/img/formen/esg/rechtwinkel-dreieck-originalgruen.png'));
            }
          }
          setAsyncStorage('symbol', symbol)
          .then((_) => {
            return;
          })
        });
      });
    });
  });

  const getDescription = (profile) => {
    if (profile == 1) return 'WOW, beeindruckend! 334 Punkte. Veränderung hat bei Dir höchste Priorität. Mit deinen Anlagen sorgst du für den grösstmöglichen Impact den du mit naturAlly beeinflussen kannst. Das Erreichen der 17 UN-Ziele für nachhaltige Entwicklung hat bei dir den höchsten Stellenwert und Du legst besonders Wert auf die Sektoren BLI und BLUB. Ein beeindruckendes ESG-Profil, weiter so! Gemeinsam schaffen wir Veränderung!';
    else if (profile == 2) return 'Überzeugend! 240 Punkte. Du leistest einen wichtigen Beitrag zur Veränderung. Grosser Impact und das Erreichen der 17 UN-Ziele für nachhaltige Entwicklung haben bei dir einen hohen Stellenwert. Vor allem die Sektoren BLI und BLUB stechen nach der Befragung in deinem ESG-Profil hervor. Mach weiter so, zusammen schaffen wir Veränderung!';
    else if (profile == 3) return 'Klasse! Du vertrittst Werte und setzt dich für das Erreichen der 17 UN-Ziele für nachhaltige Entwicklung ein. Vor allem die Sektoren BLI und BLUB stechen nach deiner Befragung in deinem ESG-Profil hervor. Du bist Teil einer Bewegung in eine nachhaltige Zukunft.';
    else return 'Willkommen! Du bist Teil einer Bewegung in eine nachhaltige Zukunft. Wir freuen uns sehr, dass Du dabei bist. Auch wenn Du relativ wenig Wert auf einzelne Werte setzt, bist du ein wichtiger Teil unserer Bewegung. Dein Geld ist Teil des Weges in eine nachhaltigere Zukunft.';
  }

  return (
    <View style={styles.container}>
      {esgProfilePoints == null || esgProfileMeaning == null ? <ActivityIndicator size='large' style={styles.activityIndicator}/> : (
        <View style={styles.outerView}>
          <Text style={styles.textStyle}>Congratulations! You have successfully assessed your ESG profile:</Text>
          <View style={styles.symbolPictureContainer}> 
            <Image
              source={symbol}
              style={styles.symbolPictureImg}
            />
          </View>
          <Text style={styles.textHeaderNameStyle}>ESG Profile:</Text>
          <Text style={styles.textHeaderRiskProfileValueStyle}>{esgProfilePoints} - {esgProfileMeaning}</Text>
          <View style={styles.profileColourBar}>
            <View style={[styles.profileOneBar, esgOneColourTone == 1 && styles.selected, esgOneColourTone == 2 && styles.nextToSelected, esgOneColourTone == 3 && styles.unselected]}/>
            <View style={[styles.profileTwoBar, esgTwoColourTone == 1 && styles.selected, esgTwoColourTone == 2 && styles.nextToSelected, esgTwoColourTone == 3 && styles.unselected]}/>
            <View style={[styles.profileThreeBar, esgThreeColourTone == 1 && styles.selected, esgThreeColourTone == 2 && styles.nextToSelected, esgThreeColourTone == 3 && styles.unselected]}/>
            <View style={[styles.profileFourBar, esgFourColourTone == 1 && styles.selected, esgFourColourTone == 2 && styles.nextToSelected, esgFourColourTone == 3 && styles.unselected]}/>
          </View>
          <Text style={styles.textDescriptionStyle}>{getDescription(esgProfilePoints)}</Text>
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
  profileOneBar: {
    flex: 1,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
    borderRightWidth: 1,
    borderRightColor: DARK_BACKGROUND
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
    borderLeftWidth: 1,
    borderLeftColor: DARK_BACKGROUND,
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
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