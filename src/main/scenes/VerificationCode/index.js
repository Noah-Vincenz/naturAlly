import React, {useState, useEffect} from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  Image,
  ImageBackground,
} from 'react-native';
import OTPInputView from '@twotalltotems/react-native-otp-input';

import Toast from 'react-native-toast-message';
import {useTranslation} from 'react-i18next';
import {useSelector, useDispatch} from 'react-redux';
import {getStyles} from './style';
import {getAsyncStorage, setAsyncStorage} from '../../util/StorageHelper';
import {
  resendOTP,
  restoreUsertoken,
  verifyOTP,
} from '../../state/auth/action-creator';

export function VerificationCode({navigation, route}) {
  const [forgotPass, setForgotPass] = useState(false);
  const [code, setCode] = useState('');
  const [resendCode, setResendCode] = useState('');
  const theme = useSelector(state => state.ThemeReducer.theme);
  const {t} = useTranslation();
  const themeColor = useSelector(state => state.ThemeReducer.color);
  const states = useSelector(state => state.authReducer);
  const styles = getStyles(theme, themeColor);
  const dispatch = useDispatch();

  const handleSubmit = handleCode => {
    console.debug('handling OTP code');
    const otpData = {
      email: route.params.toEmail,
      otpCode: Number(handleCode),
    };
    console.debug('handleSubmit otp data', otpData);
    dispatch(
      verifyOTP(otpData, result => {
        if (result && result.token) {
          console.debug('verifyOTP succeeded', result.token);
          Toast.show({
            type: 'customToast',
            text1: 'Otp verified successfully',
          });
          setAsyncStorage('token', `Bearer ${result.token}`);
          // navigation.navigate('Color Selection');
          bootstrapAsync();
        } else {
          console.debug('verifyOTP failed', result);
          setCode(''); // remove entered code
          Toast.show({
            type: 'customToast',
            text1: 'Invalid OTP. Please try again',
          });
        }
      }),
    );
  };

  useEffect(() => {
    if (route?.params?.forgotPass === true) {
      setForgotPass(true);
    }
  }, [route]);

  const handleLinkPress = () => {
    const otpData = {
      email: route.params.toEmail,
    };
    dispatch(
      resendOTP(otpData, result => {
        if (result && result.message) {
          Toast.show({
            type: 'customToast',
            text1: result.message.toString(),
          });
        }
      }),
    );
  };

  const bootstrapAsync = async () => {
    if (forgotPass) {
      console.debug('navigating to "New Password" screen');
      navigation.navigate('New Password', {
        toEmail: route.params.toEmail,
      });
    } else {
      getAsyncStorage('User_data').then(userTokenFromStorage => {
        if (userTokenFromStorage != null) {
          const setData = {
            ...userTokenFromStorage,
            loggedIn: true,
          };
          dispatch(restoreUsertoken(setData));
          setAsyncStorage('User_data', setData).then(_ => {
            navigation.navigate('Face Id');
          });
        }
      });
    }
  };
  return (
    <View style={styles.safeArea} testID="@VerificationCodeScreen">
      <ImageBackground
        testID="@ImgBG"
        source={require('resources/img/login-background.png')}
        resizeMode="cover"
        style={{flex: 1}}>
        <View>
          <View style={styles.LogoImageContainer}>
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
          <Text style={styles.HeadingText}>
            {t('VerificationCode.HeadingText')}
          </Text>
          <View style={styles.paragraphContainer}>
            <Text style={styles.paragraphText}>
              {t('VerificationCode.ParagraphText')}
            </Text>
          </View>
          <View style={styles.otpinputcontainer} testID="@OTPInput">
            <OTPInputView
              style={styles.otpStyle}
              code={code}
              autoFocusOnLoad
              onCodeChanged={codeChanged => {
                setCode(codeChanged);
              }}
              codeInputFieldStyle={styles.underlineStyleBase}
              codeInputHighlightStyle={styles.underlineStyleHighLighted}
              editable={true}
              keyboardType={'number-pad'}
              pinCount={4}
              onCodeFilled={codeFilled => {
                if (codeFilled.length === 4) {
                  handleSubmit(codeFilled);
                } else {
                  Toast.show({
                    type: 'customToast',
                    text1: 'Invalid Otp',
                  });
                }
              }}
            />
          </View>
          <TouchableOpacity
            style={styles.bottomLinkContainer}
            onPress={handleLinkPress}>
            <Text style={styles.bottomLinkText}>
              {t('VerificationCode.BottomLink')}{' '}
              <Text
                style={{
                  color: themeColor,
                }}>
                {t('VerificationCode.BottomActiveLink')}
              </Text>
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={handleSubmit}>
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
      </ImageBackground>
    </View>
  );
}
