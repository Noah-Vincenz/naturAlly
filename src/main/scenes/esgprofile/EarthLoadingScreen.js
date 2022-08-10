import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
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
import { useSelector } from 'react-redux';
import { MyAppBar } from '../../components/MyAppBar';
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_SMALL_10,
  FONT_SIZE_SMALL_11,
  FONT_SIZE_SMALL_12,
  FONT_SIZE_SMALL_13,
  FONT_SIZE_SMALL_15,
  FONT_SIZE_STANDARD_SMALL,
} from '../../resources/styles/typography';
import { FONT_FAMILY_NETTO_PRO } from '../../resources/styles/fontfamily';

export function EarthLoadingScreen({ navigation }) {
  const [isLoading, setLoading] = useState(false);
  const [viewHeight, setViewHeight] = useState(0);
  const { t } = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);

  return (
    <SafeAreaView>
      {isLoading ? (
        <ActivityIndicator size="large" style={styles.activityIndicator} />
      ) : (
        <View style={styles.container}>
          <MyAppBar
            titleName={t('EarthScreen.earthImpact')}
            titleNameStyle={styles.headerTextStyle}
          />

          <View style={styles.mainTopCont}>
            <Image
              source={require('../../resources/img/image_blue_bg_border.png')}
              style={styles.mainContainer}
            />
            <ImageBackground
              source={require('../../../../assets/images/MaskGroup.png')}
              style={styles.mainInnerCon}
              onLayout={event => {
                var { x, y, width, height } = event.nativeEvent.layout;
                console.log('height', height);
                setViewHeight(height);
              }}>
              <View style={styles.textMsgContainer}>
                <Text style={styles.textHeadStyle}>
                  {t('EarthScreen.earth')}
                </Text>

                <Text
                  style={[
                    styles.textMessageHeadStyle,
                    { marginTop: hp('2%') },
                  ]}>
                  {t('EarthScreen.esgProfile')}
                </Text>

                <Text style={styles.textMessageStyle}>
                  {t('EarthScreen.esgMsg')}
                </Text>

                <Text style={styles.iconStyle}>+</Text>

                <Text style={styles.textMessageHeadStyle}>
                  {t('EarthScreen.sdgProfile')}
                </Text>

                <Text style={styles.textMessageStyle}>
                  {t('EarthScreen.sdgMsg')}
                </Text>

                <Text style={styles.iconStyle}>=</Text>

                <Text style={styles.textMessageHeadStyle}>
                  {t('EarthScreen.personalMsg')}
                </Text>
              </View>
              <TouchableOpacity
                style={[styles.assessButtonViewStyle]}
                onPress={() => navigation.navigate('EarthScreen')}>
                <Text
                  style={[
                    styles.investmentButtonTextStyle,
                    { color: theme.PRIMARY_TEXT_COLOR },
                  ]}>
                  {t('ImpactScreen.getStarted')}
                </Text>
              </TouchableOpacity>
            </ImageBackground>
            <View style={[styles.lowerView, { top: viewHeight }]}></View>
          </View>
          <View style={styles.loadingContainer}>
            <Image
              source={require('../../resources/img/ic-logo-1.png')}
              style={styles.loadinImageStyle}
            />
            <View style={{ marginTop: hp('1%') }}>
              <Text style={styles.earthLoadingStyle}>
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
    whiteTextStyle: { color: theme.WHITE, marginHorizontal: wp('1%') },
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
    loadingContainer: {
      position: 'absolute',
      top: Platform.OS === 'android' ? hp('75%') : hp('70%'),
      alignSelf: 'center',
      alignContent: 'center',
      alignItems: 'center',
    },
    loadinImageStyle: {
      width: wp('20%'),
      height: wp('20%'),
    },
    iconStyle: {
      alignSelf: 'center',
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
    },
    textMessageHeadStyle: {
      fontSize: FONT_SIZE_SMALL_13,
      color: theme.WHITE,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    textMessageStyle: {
      fontSize: FONT_SIZE_SMALL_13,
      color: theme.WHITE,
      marginTop: hp('0.3%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
      marginTop: hp('1%'),
    },
    textHeadStyle: {
      fontSize: FONT_SIZE_STANDARD_SMALL,
      color: theme.WHITE,
      textTransform: 'uppercase',
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    textMsgContainer: {
      marginTop: hp('10%'),
      marginHorizontal: wp('5%'),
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
    mainOuterCon: {
      backgroundColor: theme.RADIO_BUTTON_BACKGROUND_COLOR,
      width: wp('75%'),
      borderRadius: 10,
      alignSelf: 'center',
      elevation: 10,
    },
    mainInnerCon: {
      backgroundColor: theme.RADIO_BUTTON_BACKGROUND_COLOR,
      width: wp('90%'),
      borderRadius: 10,
      alignSelf: 'center',
      position: 'absolute',
      elevation: 10,
      zIndex: 1,
    },
    mainTopCont: {
      marginTop: hp('8%'),
    },
    assessButtonViewStyle: {
      width: wp('53%'),
      alignSelf: 'center',
      borderRadius: 10,
      alignItems: 'center',
      backgroundColor: theme.BLUE_EARTH,
      padding: wp('2%'),
      marginBottom: hp('1.5%'),
      marginTop: hp('1.5%'),
    },
    headerTextStyle: {
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
    },
    earthLoadingStyle: {
      color: theme.TERTIARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    lowerView: {
      height: 20,
      backgroundColor: theme.RADIO_BUTTON_BACKGROUND_COLOR,
      width: '75%',
      alignSelf: 'center',
      borderBottomLeftRadius: 12,
      borderBottomRightRadius: 12,
      position: 'absolute',
    },
  });
