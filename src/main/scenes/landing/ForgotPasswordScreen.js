import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, Text, View, TouchableOpacity, Image, Platform} from 'react-native';
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_STANDARD_LARGE,
} from '../../resources/styles/typography';
import {BLACK} from '../../resources/styles/typography';
import {useTranslation} from 'react-i18next';
import {useSelector, useDispatch} from 'react-redux';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {FONT_FAMILY_NETTO_PRO} from 'resources/styles/fontfamily.js';
import Inputfield from '../components/Inputfield';
import Toast from 'react-native-toast-message';
import {forgotPassword} from '../../state/auth/action-creator';

export function ForgotPasswordScreen({navigation}) {
  const {t} = useTranslation();
  const [email, setEmail] = useState('');
  const [emailValid, setEmailValid] = useState(false);
  const theme = useSelector(state => state.ThemeReducer.theme);
  const themeColor = useSelector(state => state.ThemeReducer.color);
  const styles = getStyles(theme, themeColor);
  const dispatch = useDispatch();

  const validateMail = mail => {
    let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;
    if (mail == '') {
      Toast.show({
        type: 'customToast',
        text1: "Email can't be empty",
      });
    } else if (reg.test(mail) === false) {
      Toast.show({
        type: 'customToast',
        text1: 'Use a valid Email',
      });
      console.log('Your email address is not valid');
      setEmailValid(false);
      setEmail(mail);
      return false;
    } else {
      console.log('sdss');
      setEmailValid(true);
      setEmail(mail);
      otpCallFunc();
    }
  };
  const otpCallFunc = () => {
    const params = {
      email: email,
    };
    dispatch(
      forgotPassword(params, result => {
        if (result) {
          setTimeout(() => {
            console.log('forgot--OTP--->', result.data && result.data.otpCode);
            Toast.show({
              type: 'customToast',
              text1: result && result.message,
            });
            navigation.navigate('Verification Code', {
              otp: result.data && result.data.otpCode,
              toEmail: email,
              forgotPass: true,
            });
          }, 1000);
        } else {
          Toast.show({
            type: 'customToast',
            text1: 'Something went wrong',
          });
        }
      }),
    );
  };
  const messageActiveIcon =
    themeColor === theme.PRIMARY_GREEN
      ? require('resources/img/message-active-green.png')
      : themeColor === theme.PRIMARY_YELLOW
      ? require('resources/img/message-active-yellow.png')
      : themeColor === theme.PRIMARY_BLUE
      ? require('resources/img/message-active-blue.png')
      : themeColor === theme.PRIMARY_RED
      ? require('resources/img/message-active-pink.png')
      : require('resources/img/message-active.png');

  return (
    <View style={styles.container} testID="@ForgotPasswordScreen">
      <View style={styles.textInputView}>
        <View style={styles.logoImageContainer}>
          {theme.mode === 'Dark' ? (
            <Image
              testID="@Image"
              source={require('resources/img/naturAlly-logo-dark.png')}
              style={styles.imageLogo}
            />
          ) : (
            <Image
              source={require('resources/img/naturAlly-logo-light.png')}
              style={styles.imageLogo}
            />
          )}
          <Text style={styles.logoTextOne}>{t('Login.ForgotPassword')}</Text>
        </View>
        <View style={styles.formContainer}>
          <View>
            <Inputfield
              testID='@Input'
              style={styles.inputStyle}
              value={email}
              onChangeText={val => setEmail(val)}
              labelText={t('Login.EmailPlaceholder')}
              activeIcon={messageActiveIcon}
              inActiveIcon={require('resources/img/message-inactive.png')}
              autoCapitalize="none"
            />
          </View>
        </View>

        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => validateMail(email)}>
          {themeColor === theme.PRIMARY_GREEN ? (
            <Image
              source={require('resources/img/next-btn-green-icon.png')}
              style={styles.imageIcon}
            />
          ) : themeColor === theme.PRIMARY_YELLOW ? (
            <Image
              source={require('resources/img/next-btn-yellow-icon.png')}
              style={styles.imageIcon}
            />
          ) : themeColor === theme.PRIMARY_BLUE ? (
            <Image
              source={require('resources/img/next-btn-blue-icon.png')}
              style={styles.imageIcon}
            />
          ) : themeColor === theme.PRIMARY_RED ? (
            <Image
              source={require('resources/img/next-btn-pink-icon.png')}
              style={styles.imageIcon}
            />
          ) : (
            <Image
              source={require('resources/img/next-btn-icon.png')}
              style={styles.imageIcon}
            />
          )}
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        testID="@Button"
        style={styles.bottomLinkContainer}
        onPress={() => navigation.navigate('Sign Up')}>
        <Text style={styles.bottomLinkText}>
          {t('Login.BottomLink')}
          {'  '}
          <Text style={{color: themeColor}}>{t('Login.BottomActiveLink')}</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const getStyles = (theme, themeColor) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
    },
    textInputView: {
      alignItems: 'center',
      marginTop: '15%',
    },
    country: {
      paddingBottom: '1%',
      paddingRight: '1%',
      borderRightWidth: 1,
      borderColor: theme.TERTIARY_TEXT_COLOR,
      color: theme.TERTIARY_TEXT_COLOR,
    },
    imageIcon: {
      width: wp('20%'),
      height: wp('20%'),
    },
    logoImageContainer: {
      marginTop: hp('6%'),
    },
    imageLogo: {
      width: wp('25%'),
      height: wp('25%'),
      alignSelf: 'center',
    },
    bottomLinkContainer: {
      marginTop: hp('4%'),
      alignSelf: 'center',
    },
    bottomLinkText: {
      color: theme.TERTIARY_TEXT_COLOR,
      textAlign: 'center',
      fontFamily: FONT_FAMILY_NETTO_PRO,
      fontSize: FONT_SIZE_SMALL,
    },
    logoTextOne: {
      color: theme.PRIMARY_TEXT_COLOR,
      textAlign: 'center',
      marginTop: hp('4%'),
      fontSize: FONT_SIZE_STANDARD_LARGE,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    inputStyle: {
      borderBottomWidth: 0.6,
      borderColor: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      paddingRight: wp('20%'),
      //paddingLeft: Platform.OS === "ios" ? wp("1%") : wp('1%'),
      paddingBottom: Platform.OS === 'ios' ? 5 : 3,
      color: themeColor,
    },
    formContainer: {
      width: wp('90%'),
      alignSelf: 'center',
      marginTop: hp('1%'),
    },
    iconBtn: {
      width: wp('20%'),
      height: wp('20%'),
      alignSelf: 'center',
      marginTop: hp('5%'),
    },
  });
