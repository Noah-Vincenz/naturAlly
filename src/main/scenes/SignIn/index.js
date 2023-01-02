import React, {useRef, useState} from 'react';
import {
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
  ImageBackground,
} from 'react-native';
import {BLACK} from 'resources/styles/colours';
import {useTranslation} from 'react-i18next';
import {useSelector, useDispatch} from 'react-redux';
import Inputfield from '../components/Inputfield';
import {getStyles} from './style';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import {getAsyncStorage, setAsyncStorage} from '../../util/StorageHelper';
import {
  login,
  restoreUsertoken,
  signInUser,
} from '../../state/auth/action-creator';
import {useFocusEffect} from '@react-navigation/native';
import {
  clearLoginUserData,
  getAllRegistrationData,
  insertLoginUserData,
} from '../../database/DatabaseConfig';
import {emailRegex} from '../../util/constants';

export function SignIn({navigation}) {
  const [email, setEmail] = useState('');
  const [verifyEmail, setVerifyEmail] = useState(false);
  const [password, setPassword] = useState('');
  const [closePassword, setClosePassword] = useState(true);
  const [signUpData, setSignUpData] = React.useState([]);
  const theme = useSelector(state => state.ThemeReducer.theme);
  const themeColor = useSelector(state => state.ThemeReducer.color);

  const {t} = useTranslation();
  const styles = getStyles(theme, themeColor);

  const dispatch = useDispatch();

  useFocusEffect(
    React.useCallback(() => {
      const registrationData = getAllRegistrationData();
      if (registrationData) {
        setSignUpData(registrationData);
      }
    }, []),
  );

  const handleSignIn = () => {
    if (email === '') {
      Toast.show({
        type: 'customToast',
        text1: 'Email cannot be empty',
      });
      return false;
    } else if (password === '') {
      Toast.show({
        type: 'customToast',
        text1: 'Password cannot be empty',
      });
    } else if (!verifyEmail) {
      Toast.show({
        type: 'customToast',
        text1: 'Enter valid email address',
      });
    } else {
      const loginData = {
        email: email,
        password: password,
      };
      dispatch(
        login(loginData, result => {
          if (result && result.token) {
            dispatch(signInUser(result.token));
            setAsyncStorage('token', `Bearer ${result.token}`).then(res =>
              console.log('res', res),
            );
            Toast.show({
              type: 'customToast',
              text1: 'Login Success',
            });
            saveDataToLocal(result.user);
          } else {
            Toast.show({
              type: 'customToast',
              text1: result.message ? result.message : 'Login Failed',
            });
          }
        }),
      );
      // AsyncStorage.getItem('User_data').then(User_data => {
      //   if (User_data) {
      //     const userData = JSON.parse(User_data);
      //     console.log('USER_DATA.email', userData);
      //     console.log('email', email);
      //     console.log('USER_DATA.password', userData.password);
      //     console.log('password', password);
      //     // if (userData.email === email && userData.password === password) {
      //     signUpData.map(item => {
      //       console.log('item', item);
      //       if (item.userEmail == email && item.password == password) {
      //         const data = {
      //           userId: item.userId,
      //           userFirstName: item.firstName,
      //           userLastName: item.lastName,
      //           userEmail: item.userEmail,
      //           userPhoneNumber: item.phoneNumber,
      //         };
      //         try {
      //           clearLoginUserData();
      //           insertLoginUserData(data);
      //          Toast.show({
      //            type: 'customToast',
      //            text1: 'Login Success',
      //          });
      //           userData.loggedIn = true;
      //           userData.isBiometrySet = 'No';

      //           setAsyncStorage('User_data', userData).then(data => {
      //             dispatch(restoreUsertoken(userData));
      //           });
      //           setTimeout(() => {
      //              if (userData.profileCompleted == false) {
      //                navigation.navigate('Color Selection');
      //              } else {
      //                navigation.navigate('RootNavigator', {
      //                  screen: 'Main Tabs',
      //                });
      //              }
      //           }, 2000);
      //         } catch (error) {
      //           console.log('error', error);
      //            Toast.show({
      //              type: 'customToast',
      //              text1: 'Login Failed',
      //            });
      //         }
      //       }
      //     });
      //   } else {
      // Toast.show({
      //   type: 'customToast',
      //   text1: 'No user data present',
      // });
      //   }
      // });
    }
  };

  const saveDataToLocal = user => {
    const data = {
      userId: user._id,
      userFirstName: user.firstName,
      userLastName: user.lastName,
      userEmail: user.email,
      userPhoneNumber: user.phoneNumber,
    };
    // clearLoginUserData();
    insertLoginUserData(data);
    getAsyncStorage('User_data').then(User_data => {
      const setData = {
        ...User_data,
        first_name: user.firstName,
        last_name: user.lastName,
        email: user.email,
        phoneNo: user.phoneNumber,
        loggedIn: true,
        isBiometricAgreed: 'No',
        userId: user._id,
        isMarsModalVisible: false,
        isFinanceModalVisible: false,
      };
      setAsyncStorage('User_data', setData).then(data => {
        // console.log('data', data);
      });
      if (User_data) {
        setTimeout(() => {
          if (User_data.profileCompleted == false) {
            navigation.navigate('Color Selection');
          } else {
            navigation.navigate('RootNavigator', {
              screen: 'Main Tabs',
            });
          }
        }, 2000);
      }
    });
  };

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

  return (
    <View style={styles.safeArea} testID={'@SignInScreen'}>
      <ImageBackground
        testID='@ImageBG'
        source={require('resources/img/login-background.png')}
        resizeMode="cover"
        style={{flex: 1}}>
        <ScrollView>
          <View style={styles.logoImageContainer}>
            {theme.mode === 'Dark' ? (
              <Image
                testID="@ImageLogin"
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
              {t('Login.HeadingTextPrimary')}
            </Text>
            <Text style={styles.logoTextTwo}>
              {t('Login.HeadingTextSecondry')}
            </Text>
          </View>
          <View style={styles.formContainer}>
            <View style={styles.inputFieldContainer}>
              <Inputfield
                testID="@email"
                style={styles.inputStyle}
                value={email}
                onChangeText={val => {
                  setEmail(val);
                  if (emailRegex.test(val)) {
                    setVerifyEmail(emailRegex.test(val));
                  }
                }}
                labelText={t('Login.EmailPlaceholder')}
                activeIcon={messageActiveIcon}
                inActiveIcon={require('resources/img/message-inactive.png')}
                autoCapitalize="none"
              />
            </View>
            <View style={styles.inputFieldContainer}>
              <Inputfield
                testID="@password"
                style={styles.inputStyle}
                value={password}
                // themeColor={themeColor}
                onChangeText={val => setPassword(val)}
                labelText={t('Login.PasswordPlaceholder')}
                activeIcon={closePassword ? eyeInActiveIcon : eyeActiveIcon}
                inActiveIcon={require('resources/img/eye-close-inactive.png')}
                secureTextEntry={closePassword}
                onIconPress={() => setClosePassword(!closePassword)}
                autoCapitalize="none"
              />
            </View>
            <TouchableOpacity
              testID="@ForgotPassword"
              onPress={() => navigation.navigate('Forgot Password')}
              style={styles.fogotPassContainer}>
              <Text style={styles.forgotPassText}>
                {t('Login.ForgotPassword')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.iconBtn} onPress={handleSignIn}>
              {themeColor === theme.GREEN_MERCURY ? (
                <Image
                  source={require('resources/img/next-btn-green-icon.png')}
                  style={styles.imageIcon}
                />
              ) : themeColor === theme.YELLOW_VENUS ? (
                <Image
                  source={require('resources/img/next-btn-yellow-icon.png')}
                  style={styles.imageIcon}
                />
              ) : themeColor === theme.BLUE_EARTH ? (
                <Image
                  source={require('resources/img/next-btn-blue-icon.png')}
                  style={styles.imageIcon}
                />
              ) : themeColor === theme.RED_MARS ? (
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
            testID='@Button'
            style={styles.bottomLinkContainer}
            onPress={() => navigation.navigate('Sign Up')}>
            <Text style={styles.bottomLinkText}>
              {t('Login.BottomLink')}{' '}
              <Text style={{color: themeColor}}>
                {t('Login.BottomActiveLink')}
              </Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </ImageBackground>
    </View>
  );
}
