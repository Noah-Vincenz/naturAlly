//import liraries
import Clipboard from '@react-native-clipboard/clipboard';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Image,
  SafeAreaView,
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
import { useSelector } from 'react-redux';
import { BottomSheet } from '../../components/BottomSheet';
import { MyAppBar } from '../../components/MyAppBar';
import { EBONY_CLAY, GRAY_5, SWAMP } from '../../resources/styles/colours';
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_SMALL_15,
} from '../../resources/styles/typography';
import { FONT_FAMILY_NETTO_PRO } from '../../resources/styles/fontfamily';

// create a component
export function OptimiseProfileScreen({ route, navigation }) {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();
  const [isShareModalVisible, setShareModalVisible] = useState(false);
  const [socialText, setSocialText] = useState(0);
  let [shareUrl, setShareURL] = useState(
    'https://www.naturally.app/profilename',
  );

  return (
    <SafeAreaView style={{ flex: 1 }} testID="@OptimizeProfile">
      <View style={styles.container} testID="@Optimize">
        <MyAppBar
          imageLeftStyle={{ width: wp('12%') }}
          titleName={'naturAlly'}
          leftImage={require('../../resources/img/ic-back.png')}
          onLeftImagePress={() => navigation.goBack()}
          rightFirstImage={require('../../resources/img/ic-chat.png')}
        />
        <View style={styles.subContainer}>
          <Text style={styles.whiteTextStyle}>
            {t('Profile.OptimiseProfile.header')}
          </Text>
          <Text style={styles.whiteTextStyle}>
            {t('Profile.OptimiseProfile.successfulRecommendationText')}
          </Text>
          <Text style={styles.whiteTextStyle}>
            {t('Profile.OptimiseProfile.benefitFromAttractiveText')}
          </Text>
          <TouchableOpacity
            style={styles.completeProfileButtonViewStyle}
            onPress={() => setShareModalVisible(!isShareModalVisible)}>
            <Text style={styles.completeProfileButtonTextStyle}>
              {t('Profile.OptimiseProfile.strengthenText')}
            </Text>
          </TouchableOpacity>

          <View style={styles.optimiseTextContainer}>
            <Text style={styles.optimiseProfileTextStyle}>
              {t('Profile.OptimiseProfile.optimisingYourProfileText')}
            </Text>
          </View>
          <TouchableOpacity
            testID="@Button"
            style={styles.completeProfileButtonViewStyle}
            onPress={() => navigation.navigate('CompleteProfileQueAnsScreen')}>
            <Text style={styles.completeProfileButtonTextStyle}>
              {t('Profile.OptimiseProfile.completeProfileBTN')}
            </Text>
          </TouchableOpacity>
        </View>
        <BottomSheet
          show={isShareModalVisible}
          onOuterClick={() => setShareModalVisible(false)}>
          <LinearGradient
            testID="@LinearBG"
            colors={[EBONY_CLAY, SWAMP, GRAY_5]}
            style={styles.modalView}>
            <Text style={styles.shareTextStyle}>
              {t('Profile.OptimiseProfile.shareText')}
            </Text>
            <View style={styles.socialContainer}>
              <TouchableOpacity onPress={() => setSocialText(0)}>
                <Image
                  source={
                    socialText === 0
                      ? require('resources/img/facebook-1.png')
                      : require('resources/img/facebook.png')
                  }
                  style={styles.radioIconStyle}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setSocialText(1)}>
                <Image
                  source={
                    socialText === 1
                      ? require('resources/img/twitter.png')
                      : require('resources/img/twitter-1.png')
                  }
                  style={styles.radioIconStyle}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setSocialText(2)}>
                <Image
                  source={
                    socialText === 2
                      ? require('resources/img/linkedin-1.png')
                      : require('resources/img/linkedin.png')
                  }
                  style={styles.radioIconStyle}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setSocialText(3)}>
                <Image
                  source={
                    socialText === 3
                      ? require('resources/img/instagram-1.png')
                      : require('resources/img/instagram.png')
                  }
                  style={styles.radioIconStyle}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setSocialText(4)}>
                <Image
                  source={
                    socialText === 4
                      ? require('resources/img/pinterest-1.png')
                      : require('resources/img/pinterest.png')
                  }
                  style={styles.radioIconStyle}
                />
              </TouchableOpacity>
            </View>
            <Text style={[styles.shareTextStyle, { marginVertical: hp('1%') }]}>
              {t('Profile.OptimiseProfile.recommendText')}
            </Text>
            <View style={styles.copyLinkContainer}>
              <Text style={styles.copyLinkTextStyle}>{shareUrl}</Text>
              <TouchableOpacity onPress={() => Clipboard.setString(shareUrl)}>
                <Image
                  testID="@Image"
                  source={require('resources/img/copy.png')}
                  style={styles.copyIconStyle}
                />
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </BottomSheet>
      </View>
    </SafeAreaView>
  );
}

// define your styles
const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    subContainer: {
      padding: wp('3.5%'),
    },
    communityTextStyle: {
      paddingVertical: hp('1%'),
      marginVertical: hp('3%'),
      borderBottomWidth: wp('0.3%'),
      borderBottomColor: theme.PRIMARY_BUTTON_COLOR,
      alignSelf: 'flex-start',
    },
    whiteTextStyle: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL_15,
      marginVertical: hp('0.5%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },

    optimiseProfileTextStyle: {
      color: theme.SECONDARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL_15,
      textAlign: 'center',
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    orangeTextStyle: {
      color: theme.ORANGE_SUN,
      fontSize: FONT_SIZE_SMALL,
    },
    completeProfileButtonViewStyle: {
      width: wp('95%'),
      alignSelf: 'center',
      borderRadius: 8,
      alignItems: 'center',
      backgroundColor: theme.PRIMARY_BUTTON_COLOR,
      padding: wp('3.5%'),
      marginVertical: hp('2%'),
    },
    completeProfileButtonTextStyle: {
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
      textTransform: 'uppercase',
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
      elevation: 5,
    },
    radioIconStyle: {
      width: wp('10%'),
      height: wp('10%'),
      marginRight: wp('2%'),
    },
    shareTextStyle: {
      alignSelf: 'flex-start',
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
      marginVertical: hp('1.8%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    copyLinkContainer: {
      width: wp('92%'),
      height: hp('7%'),
      marginVertical: hp('1%'),
      padding: wp('1%'),
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderRadius: 10,
      borderWidth: wp('0.2%'),
      flexDirection: 'row',
      alignItems: 'center',
    },
    copyLinkTextStyle: {
      alignSelf: 'center',
      flex: 1,
      paddingHorizontal: wp('1%'),
      color: theme.PRIMARY_BORDER_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    copyIconStyle: {
      width: wp('7%'),
      height: wp('7%'),
      alignSelf: 'center',
    },
    socialContainer: {
      flexDirection: 'row',
      width: wp('92%'),
      marginVertical: hp('0.7%'),
    },
    optimiseTextContainer: {
      marginTop: hp('2%'),
    },
  });
