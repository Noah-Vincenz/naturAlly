import React, { useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_STANDARD_LARGE,
} from '../../resources/styles/typography';
import { BLACK } from '../../resources/styles/typography';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { FONT_FAMILY_NETTO_PRO } from 'resources/styles/fontfamily.js';
import Inputfield from '../components/Inputfield';
import Toast from 'react-native-toast-message';
import { forgotPassword, resetPassword } from '../../state/auth/action-creator';

export function ResetPasswordScreen({ navigation }) {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailValid, setEmailValid] = useState(false);
  const [closePassword, setClosePassword] = useState(true);
  const [isPasswordValid, setIsPasswordValid] = useState(false);
  const theme = useSelector(state => state.ThemeReducer.theme);
  const themeColor = useSelector(state => state.ThemeReducer.color);
  const styles = getStyles(theme, themeColor);
  const dispatch = useDispatch();
  const lowercaseLetterRegex = new RegExp('[a-z]+');
  const uppercaseLetterRegex = new RegExp('[A-Z]+');
  const digitRegex = new RegExp('[0-9]+');
  const specialCharRegex = new RegExp('[!,@,#,%,&,-,_]+');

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
      setEmailValid(false);
      setEmail(mail);
      return false;
    } else if (password == '') {
      Toast.show({
        type: 'customToast',
        text1: "Password can't be empty",
      });
    } else if (!isPasswordValid) {
      Toast.show({
        type: 'customToast',
        text1:
          'Choose strong password with minimum length of 8 characters containing 1 special character, 1 capital letter and a combination of alphanumeric characters.',
      });
      return false;
    } else {
      setEmailValid(true);
      setEmail(mail);
      otpCallFunc();
    }
  };
  const otpCallFunc = () => {
    const params = {
      email: email,
      password: password,
    };
    dispatch(
      resetPassword(params, result => {
        if (result) {
          setTimeout(() => {
            Toast.show({
              type: 'customToast',
              text1: result.message || 'Password updated successfully',
            });
            // navigation.navigate('Verification Code', {
            //   otp: result.data && result.data.otpCode,
            //   toEmail: email,
            //   forgotPass: true,
            // });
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
            : themeColor === theme.GREEN_MERCURY
              ? require('resources/img/eye-active-green.png')
              : require('resources/img/message-active.png');

  const eyeActiveIcon =
    themeColor === theme.GREEN_MERCURY
      ? require('resources/img/eye-active-green.png')
      : themeColor === theme.YELLOW_VENUS
        ? require('resources/img/eye-active-yellow.png')
        : themeColor === theme.BLUE_EARTH
          ? require('resources/img/eye-active-blue.png')
          : themeColor === theme.RED_MARS
            ? require('resources/img/eye-active-pink.png')
            : require('resources/img/eye-active.png');

  const eyeInActiveIcon =
    themeColor === theme.GREEN_MERCURY
      ? require('resources/img/eye-close-active-green.png')
      : themeColor === theme.YELLOW_VENUS
        ? require('resources/img/eye-close-active-yellow.png')
        : themeColor === theme.BLUE_EARTH
          ? require('resources/img/eye-close-active-blue.png')
          : themeColor === theme.RED_MARS
            ? require('resources/img/eye-close-active-pink.png')
            : require('resources/img/eye-close-active.png');

  const isValidPassword = password => {
    return (
      password.length > 7 &&
      lowercaseLetterRegex.test(password) &&
      uppercaseLetterRegex.test(password) &&
      digitRegex.test(password) &&
      specialCharRegex.test(password)
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.textInputView}>
        <View style={styles.logoImageContainer}>
          {theme.mode === 'Dark' ? (
            <Image
              source={require('resources/img/naturAlly-logo-dark.png')}
              style={styles.imageLogo}
            />
          ) : (
            <Image
              source={require('resources/img/naturAlly-logo-light.png')}
              style={styles.imageLogo}
            />
          )}
          <Text style={styles.logoTextOne}>
            {t('ResetPassword.LabelResetPassword') + '?'}
          </Text>
        </View>
        <View style={styles.formContainer}>
          <View>
            <Inputfield
              style={styles.inputStyle}
              value={email}
              onChangeText={val => setEmail(val)}
              labelText={t('Login.EmailPlaceholder')}
              activeIcon={messageActiveIcon}
              inActiveIcon={require('resources/img/message-inactive.png')}
              autoCapitalize="none"
            />
            <Inputfield
              style={styles.inputStyle}
              value={password}
              // themeColor={themeColor}
              onChangeText={val => {
                setPassword(val);
                let validPass = isValidPassword(val);
                if (validPass) {
                  setIsPasswordValid(true);
                } else {
                  setIsPasswordValid(false);
                }
              }}
              labelText={t('Login.PasswordPlaceholder')}
              activeIcon={closePassword ? eyeInActiveIcon : eyeActiveIcon}
              inActiveIcon={require('resources/img/eye-close-inactive.png')}
              secureTextEntry={closePassword}
              onIconPress={() => setClosePassword(!closePassword)}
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
          ) : themeColor === theme.GREEN_MERCURY ? (
            <Image
              source={require('resources/img/next-btn-green-icon.png')}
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
