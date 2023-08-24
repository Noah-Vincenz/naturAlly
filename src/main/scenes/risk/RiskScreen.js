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
import {useDispatch, useSelector} from 'react-redux';
import {BottomSheet} from '../../components/BottomSheet';
import {MyAppBar} from '../../components/MyAppBar';
import {
  BALTIC_SEA,
  EBONY,
  EBONY_CLAY,
  GRAY_5,
  GREY_MEDIUM,
  SWAMP,
} from '../../resources/styles/colours';
import {
  FONT_SIZE_SMALL_13,
  FONT_SIZE_SMALL_15,
} from '../../resources/styles/typography';
import {FONT_FAMILY_NETTO_PRO} from '../../resources/styles/fontfamily';
import {getUserDetailAction} from '../../state/user/action-creator';

export function RiskScreen({route, navigation}) {
  const [isLoading, setLoading] = useState(false);
  const [isReassessClick, setIsReassessClick] = useState(false);
  const [progressList, setProgressList] = useState([]);
  const [srriProfile, setSrriProfile] = useState(null);
  const [riskProfileName, setRiskProfileName] = useState();
  const [RiskProfileText, setRiskProfilText] = useState();
  const [userVenusSectionFromStorage, setUserVenusSectionFromStorage] =
    useState(null);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const {isSuccessModalVisible} = route.params;
  const [successModalVisible, setSuccessModalVisible] = useState(
    isSuccessModalVisible,
  );

  useEffect(() => {
    setSuccessModalVisible(isSuccessModalVisible);
    // to run whenever screen is loading
    return navigation.addListener('focus', () => {
      dispatch(
        getUserDetailAction({}, userDataFromDb => {
          if (userDataFromDb && userDataFromDb.data) {
            console.debug(
              'Successfully got user data from DB:',
              userDataFromDb.data,
            );
            setUserVenusSectionFromStorage(userDataFromDb.data.venusSection);
            let riskProfileScoreFromStorage =
              userDataFromDb.data.venusSection.riskProfileScore;
            if (riskProfileScoreFromStorage === 1) {
              console.log('isConservative');
              // setInvestorProfile(1);
              setRiskProfileName(t('Profile.Risk.RiskOut.ProfileTypes.n1'));
              setRiskProfilText(t('Profile.Risk.RiskOut.ProfileTypes.t1'));
              setSrriProfile(1);
            } else if (riskProfileScoreFromStorage === 2) {
              console.log('isModeratelyConservative');
              setRiskProfileName(t('Profile.Risk.RiskOut.ProfileTypes.n2'));
              setRiskProfilText(t('Profile.Risk.RiskOut.ProfileTypes.t2'));
              setSrriProfile(2);
            } else if (riskProfileScoreFromStorage === 3) {
              console.log('isModerate');
              setRiskProfileName(t('Profile.Risk.RiskOut.ProfileTypes.n3'));
              setRiskProfilText(t('Profile.Risk.RiskOut.ProfileTypes.t3'));
              setSrriProfile(3);
            } else if (riskProfileScoreFromStorage === 4) {
              console.log('isModeratelyAggressive');
              setRiskProfileName(t('Profile.Risk.RiskOut.ProfileTypes.n4'));
              setRiskProfilText(t('Profile.Risk.RiskOut.ProfileTypes.t4'));
              setSrriProfile(4);
            } else if (riskProfileScoreFromStorage === 5) {
              console.log('isAggressive');
              setRiskProfileName(t('Profile.Risk.RiskOut.ProfileTypes.n5'));
              setRiskProfilText(t('Profile.Risk.RiskOut.ProfileTypes.t5'));
              setSrriProfile(5);
            } else {
              // no risk profile calculated yet
              console.warn(
                'could not retrieve riskProfileScore from DB; setting to -',
              );
              setSrriProfile('-');
            }
          } else {
            console.debug('Failed to retrieve user risk score data');
            setSrriProfile('-');
          }
        }),
      );
    });
  }, [dispatch, isSuccessModalVisible, navigation, t]);

  const renderProgessView = () => {
    return progressList.map((item, index) => {
      return (
        <TouchableOpacity
          key={`${item}${index}`}
          disabled
          style={styles.progressContainerStyle}>
          <View
            style={
              item.id <= srriProfile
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
    <SafeAreaView style={{flex: 1}} testID="@RiskScreen">
      <View style={styles.container} testID="@RiskId">
        <MyAppBar
          imageLeftStyle={{marginLeft: wp('2%')}}
          titleName={'Risk'}
          titleNameStyle={styles.headerTextStyle}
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
                            styles.scoreTextStyle,
                          ]}>
                          {srriProfile}
                        </Text>
                      </LinearGradient>
                    </View>
                  </View>
                </View>
              </LinearGradient>

              <Text style={styles.subText} testID="@RiskText">
                {RiskProfileText}
              </Text>

              {isReassessClick ? (
                <Text style={styles.reassessMsgStyle}>
                  {t('ImpactScreen.reassessMsg')}
                </Text>
              ) : null}

              <TouchableOpacity
                testID="@Button"
                style={[styles.assessButtonViewStyle]}
                onPress={() => {
                  navigation.navigate('RiskProfilingScreen', {
                    userVenusSection: userVenusSectionFromStorage,
                  });
                }}>
                <Text
                  style={[
                    styles.investmentButtonTextStyle,
                    {color: theme.BUTTON_TEXT_COLOR},
                  ]}>
                  {srriProfile && srriProfile !== '-'
                    ? t('ImpactScreen.ReAssess')
                    : t('ImpactScreen.Assess')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.investmentButtonViewStyle,
                  srriProfile && srriProfile !== '-'
                    ? styles.yellowColor
                    : styles.buttonDisabled,
                ]}
                onPress={() => {
                  navigation.navigate('CompleteRiskProfilingScreen', {
                    userVenusSection: userVenusSectionFromStorage,
                  });
                }}>
                <Text
                  style={[
                    styles.investmentButtonTextStyle,
                    {
                      color:
                        srriProfile && srriProfile !== '-'
                          ? theme.BLACK
                          : theme.WHITE,
                    },
                  ]}>
                  {t('ImpactScreen.CompleteRiskProfile')}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}
      </View>
      {successModalVisible && (
        <BottomSheet
          show={successModalVisible}
          onOuterClick={() => setSuccessModalVisible(false)}>
          <LinearGradient
            colors={[EBONY_CLAY, SWAMP, GRAY_5]}
            style={styles.modalView}>
            <View style={styles.socialContainer}>
              <View style={styles.successMsgContainer}>
                <Image
                  testID="@Image"
                  source={require('../../resources/img/image_yellow_bg_border.png')}
                  style={styles.imgRoundStyle}
                />
                <Text style={styles.successMsgStyle}>
                  {t('Profile.Risk.RiskOut.successMSG')}
                </Text>
              </View>
            </View>
            <Text style={styles.bottomSheetRiskText}>
              {t('ImpactScreen.RiskProfile')}
            </Text>
            <View style={styles.conservativeContainer}>
              <Text style={styles.conservativeTextStyle}>
                {`${srriProfile} - ${riskProfileName}`}
              </Text>
              <Text style={styles.outOfMsgStyle}>
                {`${srriProfile} ${t('ImpactScreen.outOf')} 5 ${t(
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
            <Text style={styles.reassessBottomMsgStyle}>{RiskProfileText}</Text>

            <TouchableOpacity
              style={styles.investmentButtonViewStyle}
              onPress={() => setSuccessModalVisible(false)}>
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
    whiteTextStyle: {
      color: theme.WHITE,
      marginHorizontal: wp('1%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    linearGradientContainer: {
      padding: wp('3%'),
      alignItems: 'center',
      backgroundColor: 'white',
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
    scoreTextStyle: {
      position: 'absolute',
      alignSelf: 'center',
      top: 2,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    assessButtonViewStyle: {
      width: wp('93%'),
      alignSelf: 'center',
      borderRadius: 8,
      alignItems: 'center',
      backgroundColor: theme.YELLOW_VENUS,
      padding: wp('3.5%'),
      marginBottom: hp('1.5%'),
      marginTop: hp('-0.2%'),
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
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    buttonDisabled: {
      backgroundColor: theme.SECONDARY_BUTTON_COLOR,
    },

    reassessMsgStyle: {
      color: theme.SECONDARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL_13,
      marginHorizontal: wp('4%'),
      marginVertical: hp('2%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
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
    bottomSheetRiskText: {
      alignSelf: 'flex-start',
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
      marginVertical: hp('1%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    reassessBottomMsgStyle: {
      color: theme.GREY_TEXT,
      fontSize: FONT_SIZE_SMALL_13,
      marginVertical: hp('0.5%'),
      width: wp('92%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    outOfMsgStyle: {
      alignSelf: 'flex-start',
      color: theme.YELLOW_VENUS,
      fontSize: FONT_SIZE_SMALL_15,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    conservativeTextStyle: {
      alignSelf: 'flex-start',
      color: theme.GREY_TEXT,
      fontSize: FONT_SIZE_SMALL_15,
      fontFamily: FONT_FAMILY_NETTO_PRO,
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
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    filViewStyle: {
      width: wp('14.5%'),
      borderRadius: wp('10%'),
      height: hp('2%'),
      backgroundColor: theme.YELLOW_VENUS,
      marginHorizontal: wp('0.5%'),
    },
    emptyViewStyle: {
      width: wp('14.5%'),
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
    headerTextStyle: {
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
    },
    subText: {
      color: GREY_MEDIUM,
      marginHorizontal: wp('4%'),
      marginVertical: hp('2%'),
    },
    yellowColor: {
      backgroundColor: theme.YELLOW_VENUS,
    },
  });
