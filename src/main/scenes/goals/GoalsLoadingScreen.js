import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {useSelector} from 'react-redux';
import {MyAppBar} from '../../components/MyAppBar';
import {
  FONT_SIZE_26,
  FONT_SIZE_SMALL,
  FONT_SIZE_SMALL_13,
  FONT_SIZE_SMALL_15,
  FONT_SIZE_STANDARD_SMALL,
} from '../../resources/styles/typography';
import {FONT_FAMILY_NETTO_PRO} from '../../resources/styles/fontfamily';
import {RED_MARS_DARK} from '../../resources/styles/colours';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {SingleButtonAlertModalOKLarge} from '../../util/AlertModal';
import {getAsyncStorage, setAsyncStorage} from '../../util/StorageHelper';

export function GoalsLoadingScreen({navigation}) {
  const [isLoading, setLoading] = useState(false);
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    let isVisible = {isGoalModalShown: true};
    getAsyncStorage('User_data').then(data => {
      // const userData = JSON.parse(data);
      // userData.isMarsModalVisible = false;
      console.log('userData', data);
      if (data && data.isMarsModalVisible) {
        setIsModalVisible(false);
      } else {
        setIsModalVisible(true);
        const setData = {
          ...data,
          isMarsModalVisible: true,
        };
        setAsyncStorage('User_data', setData).then(getData => {
          console.log('getData', getData);
          // dispatch(updateUser(userTokenFromStorage));
          // // navigation.navigate("Color Selection")
          // navigation.navigate('RootNavigator', { screen: 'Main Tabs' })
        });
      }
    });
  }, []);
  return (
    <SafeAreaView testID='@GoalsLoadingScreen'>
      {isLoading ? (
        <ActivityIndicator size="large" style={styles.activityIndicator} />
      ) : (
        <View style={styles.container}>
          <MyAppBar
            titleName={t('Goals.MarsLoadingScreen.header')}
            titleNameStyle={styles.headerTextStyle}
          />

          {isModalVisible && (
            <SingleButtonAlertModalOKLarge
              modalText={t('Goals.marsPointContent')}
              modalAlertEnabled={isModalVisible}
              setModalAlertEnabled={setIsModalVisible}
            />
          )}

          <View style={styles.mainTopCont}>
            <Image
              testID='@ImagePrimary'
              source={require('../../resources/img/image_lightpink_bg_border.png')}
              style={styles.mainContainer}
            />
            <ImageBackground
              testID='@ImageBG'
              source={require('../../resources/img/square.png')}
              style={styles.mainInnerCon}>
              <View style={styles.textMsgContainer}>
                <Text style={styles.textHeadStyle}>
                  {t('Goals.MarsLoadingScreen.mars')}
                </Text>

                <Text style={[styles.textMessageHeadStyle, styles.marginTop2]}>
                  {t('Goals.MarsLoadingScreen.description')}
                </Text>
                <Text style={[styles.textStyles, styles.marginLeft2]}>
                  {t('Goals.MarsLoadingScreen.points')}
                </Text>
                <Text style={styles.textMessageHeadStyle}>
                  {t('Goals.MarsLoadingScreen.marsDescription')}
                </Text>

                <Text style={styles.textMessageStyle}>
                  <Text style={styles.underLine}>
                    {t('Goals.Screens.Status')}
                  </Text>
                  {t('Goals.MarsLoadingScreen.Status')}
                </Text>
                <Text style={styles.textStyles}>
                  <Text style={styles.underLine}>
                    {t('Goals.MarsLoadingScreen.MonthlyContribution')}
                  </Text>
                  {t('Goals.MarsLoadingScreen.MonthlyContributionDescription')}
                </Text>

                <TouchableOpacity
                  testID='@Button'
                  style={styles.assessButtonViewStyle}
                  onPress={() => {
                    getAsyncStorage('goalStatusComplete').then(val => {
                      if (!val) {
                        navigation.navigate('Status', {
                          nextScreen: t('Goals.Screens.Goals'),
                          hideHeaderLeft: true,
                        });
                      } else {
                        navigation.navigate(t('Goals.Screens.Goals'));
                      }
                    });
                  }}>
                  <Text
                    style={[
                      styles.investmentButtonTextStyle,
                      {color: theme.PRIMARY_TEXT_COLOR},
                    ]}>
                    {t('ImpactScreen.getStarted')}
                  </Text>
                </TouchableOpacity>
              </View>
            </ImageBackground>
          </View>
          <View style={styles.loadingContainer}>
            <Image
              source={require('../../resources/img/ic-logo-1.png')}
              style={styles.loadingImageStyle}
            />
            <View style={{marginTop: hp('1%')}}>
              <Text style={styles.marsLoadingStyle}>
                {t('ImpactScreen.loading')}
              </Text>
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.BLACK,
      flexDirection: 'column',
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
    investmentButtonTextStyle: {
      color: theme.WHITE_DARK,
      fontSize: FONT_SIZE_SMALL_15,
      textTransform: 'uppercase',
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    loadingContainer: {
      position: 'absolute',
      top: Platform.OS === 'android' ? hp('78%') : hp('70%'),
      alignSelf: 'center',
      alignContent: 'center',
      alignItems: 'center',
    },
    loadingImageStyle: {
      width: wp('20%'),
      height: wp('20%'),
    },
    textMessageHeadStyle: {
      fontSize: FONT_SIZE_SMALL_13,
      color: theme.WHITE,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      lineHeight: 18,
    },
    textMessageStyle: {
      fontSize: FONT_SIZE_SMALL_13,
      color: theme.WHITE,
      marginTop: hp('0.3%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
      marginTop: hp('1%'),
      lineHeight: 18,
    },
    textStyles: {
      fontSize: FONT_SIZE_SMALL_13,
      color: theme.WHITE,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      lineHeight: 18,
    },
    textHeadStyle: {
      fontSize: FONT_SIZE_STANDARD_SMALL,
      color: theme.WHITE,
      textTransform: 'uppercase',
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    textMsgContainer: {
      marginTop: Platform.OS === 'ios' ? hp('5%') : hp('14%'),
      marginHorizontal: wp('8%'),
    },
    mainContainer: {
      width: wp('25%'),
      height: wp('25%'),
      position: 'absolute',
      zIndex: 888,
      overflow: 'hidden',
      alignSelf: 'center',
      top: hp('-6%'),
    },
    mainInnerCon: {
      width: wp('100%'),
      alignSelf: 'center',
      position: 'absolute',
      elevation: 10,
      zIndex: 1,
      paddingBottom: Platform.OS === 'ios' ? hp('4%') : hp('6%'),
    },
    mainTopCont: {
      marginTop: hp('7%'),
    },
    assessButtonViewStyle: {
      width: wp('53%'),
      alignSelf: 'center',
      borderRadius: 10,
      alignItems: 'center',
      backgroundColor: RED_MARS_DARK,
      padding: wp('2%'),
      marginBottom: hp('1.5%'),
      marginTop: hp('1.5%'),
    },
    headerTextStyle: {
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
      textAlign: 'center',
      paddingLeft: wp('7%'),
      fontSize: FONT_SIZE_26,
    },
    marsLoadingStyle: {
      color: theme.TERTIARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    underLine: {textDecorationLine: 'underline', fontSize: 13},
    marginTop2: {marginTop: hp('2%')},
    marginLeft2: {marginLeft: '2%'},
  });
