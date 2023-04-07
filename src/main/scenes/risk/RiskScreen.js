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
  GREY_MEDIUM,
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
import {FONT_FAMILY_NETTO_PRO} from '../../resources/styles/fontfamily';
import { SlideOutLeft } from 'react-native-reanimated';


export function RiskScreen({route, navigation}) {
  const [isLoading, setLoading] = useState(false);
  const [isReassessClick, setIsReassessClick] = useState(false);
  const [isSuccessModalVisible, setSuccessModalVisible] = useState(false);
  const [selectedCount, setSelectedCount] = useState('-');
  const [progressList, setProgressList] = useState([]);
  const [riskProfileScore, setRiskProfileScore] = useState('-');
  const [allAnswerCheck, setAllAnswerCheck] = useState(false);
  const [investorProfile, setInvestorProfile] = useState('-');
  const [srriProfile, setSrriProfile] = useState(null);
  const [RiskProfile , setRiskProfile] = useState()
  const [RiskProfileText , setRiskProfilText] = useState()
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);

useEffect(()=>{

  getAsyncStorage('srrProfile').then(srriProfile => {
    console.log("srrProfile", srriProfile)
    if (srriProfile === null || srriProfile === 'null') {
      setInvestorProfile('-')
    } else {
      setInvestorProfile(`${srriProfile}`)
      if(srriProfile == 1){
        setRiskProfile(t('Profile.Risk.RiskOut.ProfileTypes.n1'))
          setRiskProfilText(t('Profile.Risk.RiskOut.ProfileTypes.t1'))
      }
      else if ( srriProfile == 2){
        setRiskProfile(t('Profile.Risk.RiskOut.ProfileTypes.n1'))
        setRiskProfilText(t('Profile.Risk.RiskOut.ProfileTypes.t2'))
      }
      else if ( srriProfile == 3){
        setRiskProfile(t('Profile.Risk.RiskOut.ProfileTypes.n3'))
          setRiskProfilText(t('Profile.Risk.RiskOut.ProfileTypes.t3'))
      }
      else if ( srriProfile == 4){
        setRiskProfile(t('Profile.Risk.RiskOut.ProfileTypes.n4'))
          setRiskProfilText(t('Profile.Risk.RiskOut.ProfileTypes.t4'))
      }
      else {
        setRiskProfile(t('Profile.Risk.RiskOut.ProfileTypes.n5'))
          setRiskProfilText(t('Profile.Risk.RiskOut.ProfileTypes.t5'))
      }
     
    }
  });
}, [])
  useEffect(() => {
    getAsyncStorage('checkingasync').then((result) => {
      console.log(result, 'getAsyncStorage1');
    }) 
    // setAsyncStorage('checkingasync', 'check');
      
    
    console.log("risk scrroe 1" ,riskProfileScore )
    console.log("risk scrroe 2" ,srriProfile )
    console.log("score 3", investorProfile)
    makeData();
    getAsyncStorage('riskProfilingScore').then(riskScore => {
      console.log("kjsnckn", riskScore)
      if (riskScore === null || riskScore === 'null') {
        setRiskProfileScore('-');
      } else {
        setRiskProfileScore(`${riskScore}`);
      }
    });
    getAsyncStorage('srrProfile').then(srriProfile => {
      console.log("srrProfile", srriProfile)
      if (srriProfile === null || srriProfile === 'null') {
        setSrriProfile('-');
      } else {
        setSrriProfile(`${srriProfile}`);
      }
    });
    getAsyncStorage('checkForAllAnswersGiven').then(answer => {
      if (answer) {
        setAllAnswerCheck(true);
      } else {
        setAllAnswerCheck(false);
      }
    });
    if (route.params !== undefined) {
      if (route.params.timeHorizonScore !== undefined) {
        const {timeHorizonScore, riskToleranceScore} = route.params;
        if (isConservative(timeHorizonScore, riskToleranceScore)) {
         console.log(1, 'setInvestorProfile');
          setInvestorProfile(1);
          
          setRiskProfile(t('Profile.Risk.RiskOut.ProfileTypes.n1'))
          setRiskProfilText(t('Profile.Risk.RiskOut.ProfileTypes.t1'))
        } else if (    
          isModeratelyConservative(timeHorizonScore, riskToleranceScore)
        ) {
          console.log(2, 'setInvestorProfile');

          setInvestorProfile(2);
          setRiskProfile(t('Profile.Risk.RiskOut.ProfileTypes.n1'))
          setRiskProfilText(t('Profile.Risk.RiskOut.ProfileTypes.t2'))
         
        } else if (isModerate(timeHorizonScore, riskToleranceScore)) {
          console.log(3 , 'setInvestorProfile');

          setInvestorProfile(3);
          setRiskProfile(t('Profile.Risk.RiskOut.ProfileTypes.n3'))
          setRiskProfilText(t('Profile.Risk.RiskOut.ProfileTypes.t3'))
         
        } else if (
          isModeratelyAggressive(timeHorizonScore, riskToleranceScore)
        ) {
          console.log(4, 'setInvestorProfile');

          setInvestorProfile(4);
          setRiskProfile(t('Profile.Risk.RiskOut.ProfileTypes.n4'))
          setRiskProfilText(t('Profile.Risk.RiskOut.ProfileTypes.t4'))
          
        } else {
          console.log(5, 'setInvestorProfile');

          setInvestorProfile(5);
          setRiskProfile(t('Profile.Risk.RiskOut.ProfileTypes.n5'))
          setRiskProfilText(t('Profile.Risk.RiskOut.ProfileTypes.t5'))
          
        }
        // if (isSrri0(timeHorizonScore, riskToleranceScore)) {
        //   setSrriProfile(0);
          
        // } 
         if (isSrri1(timeHorizonScore, riskToleranceScore)) {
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
        setAsyncStorage('srrProfile', investorProfile).then(_ => {
          // setAsyncStorage('srriProfile', srriProfile);
          console.log('inves pro set 1');
          getAsyncStorage('srrProfile').then(riskScore => {
            console.log("check scroess after set 1",riskScore )
          })
        });
        console.log("inves new +++", investorProfile)
        setSuccessModalVisible(true);
      }
    }else{
      console.log('elese', 'setInvestorProfile', route.params);
    }
  }, [route.params, investorProfile]);

  const makeData = () => {
    var arr = [];
    for (let i = 1; i <= 5; i++) {
      let object = {
        id: i,
      };
      arr.push(object);
    }
    setProgressList(arr);
  };

  const renderProgessView = () => {
    let FinalRating = investorProfile;
    console.log("csdc", FinalRating)
    return progressList.map((item, index) => {
      return (
        <TouchableOpacity
          key={`${item}${index}`}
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
                           {/* {srriProfile}  */}
                            {investorProfile}                    
                        </Text>
                      </LinearGradient>
                    </View>
                  </View>
                </View>
              </LinearGradient>

              <Text style={styles.subText} testID="@RiskText">
                {/* {t('ImpactScreen.venusSubText')} */}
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
                onPress={() => navigation.navigate('RiskProfilingScreen')}>
                <Text
                  style={[
                    styles.investmentButtonTextStyle,
                    { color: theme.BUTTON_TEXT_COLOR },
                  ]}>
                  {investorProfile !== '-'
                    ? t('ImpactScreen.ReAssess')
                    : t('ImpactScreen.Assess')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.investmentButtonViewStyle,
                  investorProfile !=='-' ? styles.yellowColor : styles.buttonDisabled,
                  
                ]}
                // onPress={() => setSuccessModalVisible(!isSuccessModalVisible)}>
                onPress={() =>
                  navigation.navigate('CompleteRiskProfilingScreen')
                }>
                <Text
                  style={[
                    styles.investmentButtonTextStyle,
                    {color: allAnswerCheck ? theme.BLACK : theme.WHITE},
                  ]}>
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
                {console.log("inves___",investorProfile)}
                {`${investorProfile} - ${RiskProfile}`}
              </Text>
              <Text style={styles.outOfMsgStyle}>
                {`${investorProfile} ${t('ImpactScreen.outOf')} 5 ${t(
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
            <Text style={styles.reassessBottomMsgStyle}>
              {/* {t('ImpactScreen.reassessMsg')} */}
              {RiskProfileText}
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
    whiteTextStyle: {
      color: theme.WHITE,
      marginHorizontal: wp('1%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    linearGradientContainer: {
      padding: wp('3%'),
      alignItems: 'center',
      backgroundColor: 'white'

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
