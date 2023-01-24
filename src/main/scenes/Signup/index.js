import React, { useState, useRef, useEffect } from 'react';
import {
  SafeAreaView,
  Text,
  View,
  Image,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
  Platform,
} from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Toast from 'react-native-toast-message';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import Inputfield from '../components/Inputfield';
import { getStyles } from './style';
import { BLACK } from 'resources/styles/colours';
// import PhoneInput from "react-native-phone-number-input";
// import Icon from 'react-native-vector-icons/dist/FontAwesome'
import CountryPicker, { DARK_THEME } from 'react-native-country-picker-modal';
import {
  FONT_SIZE_STANDARD,
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_LARGE,
  FONT_SIZE_LOGO,
  FONT_SIZE_SMALL,
  FONT_WEIGHT_REGULAR,
  FONT_FAMILY_NETTO_PRO,
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_SMALL_15,
} from 'resources/styles/typography';
import { signUp } from '../../state/auth/action-creator';
import { SIGN_UP_FAILURE } from '../../state/auth/types';
import { setAsyncStorage } from '../../util/StorageHelper';
import {
  deletePensionData,
  deletePropertyData,
  deleteSafeData,
  getUserProfileData,
  insertLoginUserData,
} from '../../database/DatabaseConfig';
import { emailRegex, phoneNoRegex } from '../../util/constants';

export function Signup({ navigation }) {
  const [fname, setFName] = useState('');
  const [lname, setLName] = useState('');
  const [emailAdd, setEmailAdd] = useState('');
  const [verifyEmail, setVerifyEmail] = useState(false);
  const [phoneNo, setPhoneNo] = useState('');
  const [createPassword, setCreatePassword] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [closePassword1, setClosePassword1] = useState(false);
  const [closePassword2, setClosePassword2] = useState(false);
  const [formattedText, setFormattedText] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [pickr, setPickr] = useState({
    callingCode: ['49'],
    cca2: 'DE',
    currency: ['EUR'],
    flag: 'flag-de',
    name: 'Germany',
    region: 'Europe',
    subregion: 'Western Europe',
  });
  const [isPasswordValid, setIsPasswordValid] = useState(false);
  const [newWidth, setNewWidth] = useState(false);
  // const phoneInput = useRef(null);
  const lowercaseLetterRegex = new RegExp('[a-z]+');
  const uppercaseLetterRegex = new RegExp('[A-Z]+');
  const digitRegex = new RegExp('[0-9]+');
  const specialCharRegex = new RegExp('[!,@,#,%,&,-,_]+');
  const theme = useSelector(state => state.ThemeReducer.theme);
  const themeColor = useSelector(state => state.ThemeReducer.color);
  const isSignupError = useSelector(state => state.authReducer.signupError);
  const { t } = useTranslation();
  const styles = getStyles(theme, themeColor, newWidth);
  const dispatch = useDispatch();

  useEffect(() => {
    if (isSignupError) {
      Toast.show({
        type: 'customToast',
        text1: isSignupError.message.toString(),
      });
      dispatch({
        type: SIGN_UP_FAILURE,
        payload: '',
      });
    }
  }, [isSignupError]);

  const handleSignUp = () => {
    if (fname === '') {
      Toast.show({
        type: 'customToast',
        text1: 'First name cannot be empty',
      });
      return false;
    } else if (lname === '') {
      Toast.show({
        type: 'customToast',
        text1: 'Last name cannot be empty',
      });
      return false;
    } else if (emailAdd === '') {
      Toast.show({
        type: 'customToast',
        text1: 'email cannot be empty',
      });
      return false;
    } else if (phoneNo === '') {
      Toast.show({
        type: 'customToast',
        text1: 'Phone number cannot be empty',
      });
      return false;
    } else if (createPassword === '') {
      Toast.show({
        type: 'customToast',
        text1: 'Password cannot be empty',
      });
      return false;
    } else if (confirmPass === '') {
      Toast.show({
        type: 'customToast',
        text1: 'Confirm password cannot be empty',
      });
      return false;
    } else if (createPassword !== confirmPass) {
      Toast.show({
        type: 'customToast',
        text1: 'Password must match with confirm password',
      });
      return false;
    } else if (!formattedText) {
      Toast.show({
        type: 'customToast',
        text1: 'Enter a valid phone number',
      });
      return false;
    } else if (!isPasswordValid) {
      Toast.show({
        type: 'customToast',
        text1:
          'Choose strong password with minimum length of 8 characters containing 1 special character, 1 capital letter and a combination of alphanumeric characters.',
      });
      return false;
    } else if (!verifyEmail) {
      Toast.show({
        type: 'customToast',
        text1: 'Enter a valid email address',
      });
    } else {
      const signupData = {
        email: emailAdd,
        password: createPassword,
        phoneNumber: phoneNo,
        firstName: fname,
        lastName: lname,
      };
      signUpCall(signupData);
    }
  };

  const signUpCall = signupData => {
    dispatch(
      signUp(signupData, result => {
        if (result && result.message) {
          Toast.show({
            type: 'customToast',
            text1: result.message.toString(),
          });
          const uId = result && result.data && result.data._id;
          if (uId) saveDataToLocal(uId);
        }
      }),
    );
  };

  const saveDataToLocal = userId => {
    const userData = {
      first_name: fname,
      last_name: lname,
      email: emailAdd,
      phoneNo: phoneNo,
      loggedIn: false,
      profileCompleted: false,
      isBiometricAgreed: 'NoResponse',
      userId,
      isFinanceModalVisible: false,
      isMarsModalVisible: false,
    };
    setAsyncStorage('User_data', userData).then(_ => { });
    const data = {
      userId: userId,
      userFirstName: fname,
      userLastName: lname,
      userEmail: emailAdd,
      userPhoneNumber: phoneNo,
    };
    const logData = getUserProfileData();
    console.log("lof data", data)
    const isIdExist = logData.map(item => item.userId).indexOf(userId);
    if (isIdExist !== -1) {
      deletePensionData(item.userId);
      deletePropertyData(item.userId);
      deleteSafeData(item.userId);
    }
    insertLoginUserData(data);
    setTimeout(() => {
      navigation.navigate('Verification Code', {
        otp: '',
        toEmail: userData.email,
      });
    }, 1000);
  };

  const userActiveIcon =
    themeColor === theme.GREEN_MERCURY
      ? require('resources/img/user-active-green.png')
      : themeColor === theme.YELLOW_VENUS
        ? require('resources/img/user-active-yellow.png')
        : themeColor === theme.BLUE_EARTH
          ? require('resources/img/user-active-blue.png')
          : themeColor === theme.RED_MARS
            ? require('resources/img/user-active-pink.png')
            : require('resources/img/user-active.png');

  const messageActiveIcon =
    themeColor === theme.GREEN_MERCURY
      ? require('resources/img/message-active-green.png')
      : themeColor === theme.YELLOW_VENUS
        ? require('resources/img/message-active-yellow.png')
        : themeColor === theme.BLUE_EARTH
          ? require('resources/img/message-active-blue.png')
          : themeColor === theme.RED_MARS
            ? require('resources/img/message-active-pink.png')
            : require('resources/img/message-active.png');

  const phoneActiveIcon =
    themeColor === theme.GREEN_MERCURY
      ? require('resources/img/phone-active-green.png')
      : themeColor === theme.YELLOW_VENUS
        ? require('resources/img/phone-active-yellow.png')
        : themeColor === theme.BLUE_EARTH
          ? require('resources/img/phone-active-blue.png')
          : themeColor === theme.RED_MARS
            ? require('resources/img/phone-active-pink.png')
            : require('resources/img/phone-active.png');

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

  const countryPickerTheme = {
    ...DARK_THEME,
    onBackgroundTextColor: themeColor,
    fontSize: FONT_SIZE_EXTRA_SMALL,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  };

  const isValidPassword = password => {
    console.debug('Validating password strength');
    console.debug(`password.length > 7: ${password.length > 7}`);
    console.debug(
      `lowercaseLetterRegex.test(password): ${lowercaseLetterRegex.test(
        password,
      )}`,
    );
    console.debug(
      `uppercaseLetterRegex.test(password): ${uppercaseLetterRegex.test(
        password,
      )}`,
    );
    console.debug(`digitRegex.test(password): ${digitRegex.test(password)}`);
    console.debug(
      `specialCharRegex.test(password): ${specialCharRegex.test(password)}`,
    );
    return (
      password.length > 7 &&
      lowercaseLetterRegex.test(password) &&
      uppercaseLetterRegex.test(password) &&
      digitRegex.test(password) &&
      specialCharRegex.test(password)
    );
  };

  useEffect(() => {
    if (pickr.callingCode[0].length === 4) {
      setNewWidth(true);
    } else {
      setNewWidth(false);
    }
  }, [pickr]);

  return (
    <View style={styles.safeArea} testID={'@SignUpScreen'}>
      <ImageBackground
        testID="@ImageBG"
        source={require('resources/img/login-background.png')}
        resizeMode="cover"
        style={{ flex: 1 }}>
        <ScrollView>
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
          </View>
          <View style={styles.formContainer}>
            <View style={styles.inputFieldContainer}>
              <Inputfield
                testID="@FirstName"
                style={styles.inputStyle}
                value={fname}
                onChangeText={val => setFName(val)}
                labelText={t('Register.FirstnamePlaceholder')}
                activeIcon={userActiveIcon}
                inActiveIcon={require('resources/img/user-inactive.png')}
                autoCapitalize="none"
              />
            </View>
            <View style={styles.inputFieldContainer}>
              <Inputfield
                testID="@LastName"
                style={styles.inputStyle}
                value={lname}
                onChangeText={val => setLName(val)}
                labelText={t('Register.LastnamePlaceholder')}
                activeIcon={userActiveIcon}
                inActiveIcon={require('resources/img/user-inactive.png')}
                autoCapitalize="none"
              />
            </View>
            <View style={styles.inputFieldContainer}>
              <Inputfield
                testID="@email"
                style={styles.inputStyle}
                value={emailAdd}
                onChangeText={val => {
                  setEmailAdd(val);
                  let validEmail = emailRegex.test(val);
                  validEmail === true
                    ? setVerifyEmail(true)
                    : setVerifyEmail(false);
                }}
                labelText={t('Register.EmailPlaceholder')}
                activeIcon={messageActiveIcon}
                inActiveIcon={require('resources/img/message-inactive.png')}
                autoCapitalize="none"
              />
            </View>
            <View style={{ flexDirection: "row", alignItems: "flex-end", marginTop: 8, }}>
              <CountryPicker
                theme={countryPickerTheme}
                withCallingCode={true}
                withCallingCodeButton={true}
                withFilter={true}
                withFlag={false}
                withFlagButton={false}
                countryCode={pickr.cca2}
                containerButtonStyle={[
                  styles.countryPickerButtonStyle,
                  // {marginBottom:-2},
                  phoneNo || isFocused
                    ? styles.countrySelected
                    : styles.countryNotSelected,
                ]}
                translation="eng"
                onSelect={data => {
                  setPickr(data);
                }}
              />
              <Inputfield
                testID="@PhoneNo"
                isPhoneInput={true}
                isValueLengthFour={newWidth}
                keyboardType={'numeric'}
                imageStyle={styles.imageStyle}
                value={phoneNo}
                onChangeText={val => {
                  if (val) {
                    setPhoneNo(val);
                    setFormattedText(
                      phoneNoRegex.test('+' + pickr.callingCode[0] + val),
                    );
                  } else {
                    setPhoneNo('');
                    setFormattedText(false);
                  }
                }}
                style={[
                  styles.inputStyle,
                  Platform.OS === 'ios'
                    ? styles.phoneInputIos
                    : styles.phoneInputAndroid,
                ]}
                isFocused={val => {
                  setIsFocused(val);
                }}
                labelText={t('Register.PhonePlaceholder')}
                activeIcon={phoneActiveIcon}
                inActiveIcon={require('resources/img/phone-inactive.png')}
                autoCapitalize="none"
              />
            </View>


            {/* <View style={[styles.inputFieldContainer2, styles.secondContainer]}
              isFocused={true}
            >
              <CountryPicker
                theme={countryPickerTheme}
                withCallingCode={true}
                withCallingCodeButton={true}
                withFilter={true}
                withFlag={false}
                withFlagButton={false}
                countryCode={pickr.cca2}
                containerButtonStyle={[
                  styles.countryPickerButtonStyle,
                  // {marginBottom:-2},
                  phoneNo || isFocused
                    ? styles.countrySelected
                    : styles.countryNotSelected,
                ]}
                translation="eng"
                onSelect={data => {
                  setPickr(data);
                }}
              />
              <Inputfield
                testID="@PhoneNo"
                isPhoneInput={true}
                isValueLengthFour={newWidth}
                keyboardType={'numeric'}
                imageStyle={styles.imageStyle}
                style={[
                  styles.inputStyle2,
                  Platform.OS === 'ios'
                    ? styles.phoneInputIos
                    : styles.phoneInputAndroid,
                ]}
                value={phoneNo}
                onChangeText={val => {
                  if (val) {
                    setPhoneNo(val);
                    setFormattedText(
                      phoneNoRegex.test('+' + pickr.callingCode[0] + val),
                    );
                  } else {
                    setPhoneNo('');
                    setFormattedText(false);
                  }
                }}
                isFocused={val => {
                  setIsFocused(val);
                }}
                labelText={t('Register.PhonePlaceholder')}
                activeIcon={phoneActiveIcon}
                inActiveIcon={require('resources/img/phone-inactive.png')}
                autoCapitalize="none"
              />
            </View> */}
            <View style={styles.inputFieldContainer}>
              <Inputfield
                testID="@password"
                style={styles.inputStyle}
                value={createPassword}
                onChangeText={val => {
                  setCreatePassword(val);
                  let validPass = isValidPassword(val);
                  if (validPass) {
                    setIsPasswordValid(true);
                  } else {
                    setIsPasswordValid(false);
                  }
                }}
                labelText={t('Register.CreatePasswordPlaceholder')}
                activeIcon={closePassword1 ? eyeInActiveIcon : eyeActiveIcon}
                inActiveIcon={require('resources/img/eye-open-inactive.png')}
                secureTextEntry={closePassword1}
                onIconPress={() => setClosePassword1(!closePassword1)}
                autoCapitalize="none"
              />
            </View>
            <View style={styles.inputFieldContainer}>
              <Inputfield
                style={styles.inputStyle}
                value={confirmPass}
                onChangeText={val => setConfirmPass(val)}
                labelText={t('Register.ConfirmPasswordPlaceholder')}
                activeIcon={closePassword2 ? eyeInActiveIcon : eyeActiveIcon}
                inActiveIcon={require('resources/img/eye-open-inactive.png')}
                secureTextEntry={closePassword2}
                onIconPress={() => setClosePassword2(!closePassword2)}
                autoCapitalize="none"
              />
            </View>
            <TouchableOpacity style={styles.iconBtn} onPress={handleSignUp}>
              {themeColor === theme.PRIMARY_GREEN ||
                themeColor === theme.GREEN_MERCURY ? (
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
            testID="@ParentBTN"
            style={styles.bottomLinkContainer}
            onPress={() => navigation.navigate('Sign In')}>
            <Text style={styles.bottomLinkText} testID="@ChildBTN">
              {t('Register.BottomLink')}{' '}
              <Text style={{ color: themeColor }} testID="@ChildBTN2">
                {t('Register.BottomActiveLink')}
              </Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </ImageBackground>
    </View>
  );
}
