import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {useSelector} from 'react-redux';
import {BottomSheet} from '../../components/BottomSheet';
import {MyAppBar} from '../../components/MyAppBar';
import {
  BALTIC_SEA,
  EBONY,
  EBONY_CLAY,
  GRAY_5,
  SWAMP,
} from '../../resources/styles/colours';
import {
  FONT_SIZE_SMALL_13,
  FONT_SIZE_SMALL_15,
} from '../../resources/styles/typography';
import {getAsyncStorage, setAsyncStorage} from '../../util/StorageHelper';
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
} from '../profile/util/RiskProfilingCalculation';

export function ImpactScreen({route, navigation}) {
  const [isLoading, setLoading] = useState(false);
  const [isReassessClick, setIsReassessClick] = useState(false);
  const [isSuccessModalVisible, setSuccessModalVisible] = useState(false);
  const [selectedCount, setSelectedCount] = useState(0);
  const [progressList, setProgressList] = useState([]);
  const [riskProfileScore, setRiskProfileScore] = useState('-');
  const [investorProfile, setInvestorProfile] = useState(null);
  const [srriProfile, setSrriProfile] = useState(null);
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);

  useEffect(() => {
    makeData();
    getAsyncStorage('riskProfilingScore').then(riskScore => {
      console.log('Get Risk Score', riskScore);
      if (riskScore === null || riskScore === 'null') {
        setRiskProfileScore('-');
      } else {
        setRiskProfileScore(`${riskScore}`);
      }
    });
    if (route.params !== undefined) {
      if (route.params.timeHorizonScore !== undefined) {
        const {timeHorizonScore, riskToleranceScore} = route.params;
        console.log(
          '@@timeHorizonScore, riskToleranceScore',
          timeHorizonScore,
          riskToleranceScore,
        );
        if (isConservative(timeHorizonScore, riskToleranceScore)) {
          setInvestorProfile(1);
        } else if (
          isModeratelyConservative(timeHorizonScore, riskToleranceScore)
        ) {
          setInvestorProfile(2);
        } else if (isModerate(timeHorizonScore, riskToleranceScore)) {
          setInvestorProfile(3);
        } else if (
          isModeratelyAggressive(timeHorizonScore, riskToleranceScore)
        ) {
          setInvestorProfile(4);
        } else {
          setInvestorProfile(5);
        }
        if (isSrri0(timeHorizonScore, riskToleranceScore)) {
          setSrriProfile(0);
        } else if (isSrri1(timeHorizonScore, riskToleranceScore)) {
          setSrriProfile(1);
        } else if (isSrri2(timeHorizonScore, riskToleranceScore)) {
          setSrriProfile(2);
        } else if (isSrri3(timeHorizonScore, riskToleranceScore)) {
          setSrriProfile(3);
        } else if (isSrri4(timeHorizonScore, riskToleranceScore)) {
          setSrriProfile(4);
        } else if (isSrri5(timeHorizonScore, riskToleranceScore)) {
          setSrriProfile(5);
        } else {
          setSrriProfile(6);
        }
        setAsyncStorage('investorProfile', investorProfile).then(_ => {
          setAsyncStorage('srriProfile', srriProfile);
        });
        setSuccessModalVisible(true);
      }
    }
  }, [route.params, investorProfile, srriProfile]);

  const makeData = () => {
    var arr = [];
    for (let i = 1; i <= 7; i++) {
      let object = {
        id: i,
      };
      arr.push(object);
    }
    setProgressList(arr);
  };

  const renderProgessView = () => {
    console.log('@@srriProfile', srriProfile);
    let FinalRating = srriProfile;
    return progressList.map((item, index) => {
      return (
        <TouchableOpacity
          disabled
          style={styles.progressContainerStyle}
          onPress={() => setSelectedCount(index + 1)}>
          <View
            style={
              item.id <= FinalRating
                ? styles.filViewStyle
                : styles.emptyViewStyle
            }
            key={index.toString()}
          />
        </TouchableOpacity>
      );
    });
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={styles.container}>
        <MyAppBar
          imageLeftStyle={{marginLeft: wp('2%')}}
          titleName={'Risk'}
          leftImage={require('../../resources/img/ic-logo-1.png')}
          onLeftImagePress={() => navigation.openDrawer()}
          rightFirstImage={require('../../resources/img/ic-chat.png')}
        />
        {isLoading ? (
          <ActivityIndicator size="large" style={styles.activityIndicator} />
        ) : (
          <ScrollView contentContainerStyle={styles.scrollContainer}>
            <View style={styles.container}>
              <LinearGradient
                style={styles.topContainer}
                angle={180}
                colors={[BALTIC_SEA, EBONY]}>
                <View
                  style={{
                    flex: 1,
                    alignSelf: 'center',
                  }}>
                  <View style={styles.counterMainViewStyle}>
                    <Text style={styles.whiteTextStyle}>
                      {t('ImpactScreen.RiskProfile')}
                    </Text>
                    <View style={styles.roundDotViewStyle}>
                      <LinearGradient
                        style={styles.linearGradientContainer}
                        angle={180}
                        colors={[BALTIC_SEA, EBONY]}>
                        <Text
                          style={[
                            styles.countTextStyle,
                            {
                              position: 'absolute',
                              alignSelf: 'center',
                              top: 2,
                            },
                          ]}>
                          {riskProfileScore}
                        </Text>
                      </LinearGradient>
                    </View>
                  </View>
                </View>
              </LinearGradient>

              {isReassessClick ? (
                <Text style={styles.ressassMsgStyle}>
                  {t('ImpactScreen.reassessMsg')}
                </Text>
              ) : null}

              <TouchableOpacity
                style={[styles.assessButtonViewStyle]}
                onPress={() => navigation.navigate('RiskProfilingScreen')}>
                <Text
                  style={[
                    styles.investmentButtonTextStyle,
                    {color: theme.BUTTON_TEXT_COLOR},
                  ]}>
                  {riskProfileScore !== '-'
                    ? t('ImpactScreen.ReAssess')
                    : t('ImpactScreen.Assess')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.investmentButtonViewStyle,
                  styles.buttonDisabled,
                ]}
                // onPress={() => setSuccessModalVisible(!isSuccessModalVisible)}>
                onPress={() =>
                  navigation.navigate('CompleteRiskProfilingScreen')
                }>
                <Text style={styles.investmentButtonTextStyle}>
                  {t('ImpactScreen.CompleteRiskProfile')}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}
      </View>
      {isSuccessModalVisible && (
        <BottomSheet
          show={isSuccessModalVisible}
          onOuterClick={() => setSuccessModalVisible(false)}>
          <LinearGradient
            colors={[EBONY_CLAY, SWAMP, GRAY_5]}
            style={styles.modalView}>
            <View style={styles.socialContainer}>
              <View style={styles.successMsgContainer}>
                <Image
                  source={require('../../resources/img/image_yellow_bg_border.png')}
                  style={styles.imgRoundStyle}
                />
                <Text style={styles.successMsgStyle}>
                  {t('ImpactScreen.successRiskProfile')}
                </Text>
              </View>
            </View>
            <Text style={styles.bottomsheetRiskText}>
              {t('ImpactScreen.RiskProfile')}
            </Text>
            <View style={styles.conservativeContainer}>
              <Text style={styles.conservativeTextStyle}>
                {`${srriProfile} - ${t('ImpactScreen.conservative')}`}
              </Text>
              <Text style={styles.outofMsgStyle}>
                {`${srriProfile} ${t('ImpactScreen.outOf')} 7 ${t(
                  'ImpactScreen.SRRI',
                )}`}
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
              }}>
              {renderProgessView()}
            </View>
            <Text style={styles.ressassBottomMsgStyle}>
              {t('ImpactScreen.reassessMsg')}
            </Text>

            <TouchableOpacity
              style={styles.investmentButtonViewStyle}
              onPress={() => setSuccessModalVisible(!isSuccessModalVisible)}>
              <Text
                style={[
                  styles.investmentButtonTextStyle,
                  {color: theme.BUTTON_TEXT_COLOR},
                ]}>
                {t('ImpactScreen.done')}
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </BottomSheet>
      )}
    </SafeAreaView>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    scrollContainer: {
      paddingBottom: hp('2%'),
    },
    activityIndicator: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    profileTopMainContainerView: {
      width: wp('95%'),
      alignSelf: 'center',
      flexDirection: 'column',
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderRadius: 15,
      borderWidth: wp('0.4%'),
      overflow: 'hidden',
    },
    topContainer: {
      width: wp('95%'),
      flexDirection: 'row',
      backgroundColor: theme.PRIMARY_BORDER_COLOR,
      borderRadius: 10,
      borderColor: theme.GREDIENT_GREY_BORDER,
      padding: hp('2%'),
      alignSelf: 'center',
    },
    whiteTextStyle: {color: theme.WHITE, marginHorizontal: wp('1%')},
    linearGradientContainer: {
      padding: wp('3%'),
      alignItems: 'center',
    },
    roundDotViewStyle: {
      borderRadius: 15,
      borderWidth: wp('0.4%'),
      borderColor: theme.PRIMARY_BORDER_COLOR,
      overflow: 'hidden',
    },
    counterMainViewStyle: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    countTextStyle: {
      color: theme.YELLOW_VENUS,
      fontSize: FONT_SIZE_SMALL_15,
    },
    assessButtonViewStyle: {
      width: wp('93%'),
      alignSelf: 'center',
      borderRadius: 8,
      alignItems: 'center',
      backgroundColor: theme.YELLOW_VENUS,
      padding: wp('3.5%'),
      marginBottom: hp('1.5%'),
      marginTop: hp('3%'),
    },
    investmentButtonViewStyle: {
      width: wp('93%'),
      alignSelf: 'center',
      borderRadius: 8,
      alignItems: 'center',
      backgroundColor: theme.YELLOW_VENUS,
      padding: wp('3.5%'),
      marginVertical: hp('1.5%'),
    },
    investmentButtonTextStyle: {
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
      textTransform: 'uppercase',
    },
    buttonDisabled: {
      backgroundColor: theme.SECONDARY_BUTTON_COLOR,
    },

    ressassMsgStyle: {
      color: theme.SECONDARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL_13,
      marginHorizontal: wp('4%'),
      marginVertical: hp('2%'),
    },
    modalView: {
      width: wp('100%'),
      position: 'absolute',
      bottom: 0,
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      padding: wp('4%'),
      alignItems: 'center',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 10,
    },
    shareTextStyle: {
      alignSelf: 'flex-start',
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
    },
    socialContainer: {
      flexDirection: 'column',
      width: wp('92%'),
      marginVertical: hp('0.7%'),
    },
    imgRoundStyle: {
      width: wp('10%'),
      height: wp('10%'),
    },
    bottomsheetRiskText: {
      alignSelf: 'flex-start',
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
      marginVertical: hp('1%'),
    },
    ressassBottomMsgStyle: {
      color: theme.SECONDARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL_13,
      marginVertical: hp('0.5%'),
      width: wp('92%'),
    },
    outofMsgStyle: {
      alignSelf: 'flex-start',
      color: theme.YELLOW_VENUS,
      fontSize: FONT_SIZE_SMALL_15,
    },
    conservativeTextStyle: {
      alignSelf: 'flex-start',
      color: theme.SECONDARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL_15,
    },
    conservativeContainer: {
      justifyContent: 'space-between',
      flexDirection: 'row',
      width: wp('92%'),
      marginVertical: hp('1%'),
    },
    successMsgContainer: {
      flexDirection: 'row',
      width: wp('92%'),
    },
    successMsgStyle: {
      flex: 1,
      marginLeft: wp('3%'),
      alignSelf: 'flex-start',
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
    },
    filViewStyle: {
      width: wp('11.5%'),
      borderRadius: wp('10%'),
      height: hp('2%'),
      backgroundColor: theme.YELLOW_VENUS,
      marginHorizontal: wp('0.5%'),
    },
    emptyViewStyle: {
      width: wp('11.5%'),
      borderRadius: wp('10%'),
      borderWidth: wp('0.4%'),
      borderColor: theme.SECONDARY_BUTTON_COLOR,
      height: hp('2%'),
      marginHorizontal: wp('0.5%'),
    },
    progressContainerStyle: {
      marginVertical: hp('1.5%'),
      width: wp('92%'),
      flex: 1,
    },
  });
