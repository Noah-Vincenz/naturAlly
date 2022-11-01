import React, {useState, useRef, useEffect} from 'react';
import {
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  Image,
  ImageBackground,
  ScrollView,
} from 'react-native';
import OtpInputs from 'react-native-otp-inputs';
import {FONT_FAMILY_NETTO_PRO} from 'resources/styles/fontfamily';
import Toast from 'react-native-toast-message';
import {useTranslation} from 'react-i18next';
import {useSelector, useDispatch} from 'react-redux';
import {getStyles} from './style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {BLACK} from 'resources/styles/colours';
import {FONT_SIZE_STANDARD_LARGE} from 'resources/styles/typography';
import {getAsyncStorage, setAsyncStorage} from '../../util/StorageHelper';
import {
  resendOTP,
  restoreUsertoken,
  verifyOTP,
} from '../../state/auth/action-creator';

export function VerificationCode({navigation, route}) {
  // console.log("route.params.otpppp==>",route.params.otp)
  const [otpcode, setOtpCode] = useState(route?.params?.otp);
  const [forgotPass, setForgotPass] = useState(false);
  const [code, setCode] = useState('');
  const [resendCode, setResendCode] = useState('');
  const theme = useSelector(state => state.ThemeReducer.theme);
  const {t} = useTranslation();
  const themeColor = useSelector(state => state.ThemeReducer.color);
  const states = useSelector(state => state.authReducer);
  const styles = getStyles(theme, themeColor);
  // console.log('state', states);
  const dispatch = useDispatch();

  const handleSubmit = () => {
    const otpData = {
      email: route.params.toEmail,
      otpCode: Number(code),
    };
    dispatch(
      verifyOTP(otpData, result => {
        if (result && result.token) {
          Toast.show({
            type: 'customToast',
            text1: 'Otp verified successfully',
          });
          setAsyncStorage('token', `Bearer ${result.token}`).then(res =>
            console.log('res', res),
          );
          // navigation.navigate('Color Selection');
          bootstrapAsync();
        } else {
          Toast.show({
            type: 'customToast',
            text1: 'Invalid Otp',
          });
        }
      }),
    );
  };

  useEffect(() => {
    if (route?.params?.forgotPass == true) {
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
    // fetch('http://18.192.197.167:3001/api/send-email', {
    //   headers: {
    //     'Content-type': 'application/json',
    //   },
    //   method: 'POST',
    //   body: JSON.stringify({
    //     toEmail: route.params.toEmail,
    //   }),
    // })
    //   .then(response => response.json())
    //   .then(response2 => {
    //     console.log('asdasdsa');
    //     var msgstr = response2.msg.split(' ');
    //     if (response2.data) {
    //       setOtpCode(msgstr[5]);
    //       bootstrapAsync();
    //     }
    //   });
  };
  const bootstrapAsync = async () => {
    console.log('qwer');
    if (forgotPass) {
      console.log('here');
      navigation.navigate('New Password');
    } else {
      getAsyncStorage('User_data').then(userTokenFromStorage => {
        console.log('/////', userTokenFromStorage);
        if (userTokenFromStorage != null && userTokenFromStorage != undefined) {
          const setData = {
            ...userTokenFromStorage,
            loggedIn: true,
          };
          dispatch(restoreUsertoken(setData));
          // navigation.navigate("Color Selection")
          setAsyncStorage('User_data', setData).then(_ => {
            navigation.navigate('Face Id');
          });
        }
      });
    }
  };
  return (
    <View style={styles.safeArea}>
      <ImageBackground
        source={require('resources/img/login-background.png')}
        resizeMode="cover"
        style={{flex: 1}}>
        <ScrollView>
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
          <View style={styles.otpinputcontainer}>
            <OtpInputs
              handleChange={code => console.log(code)}
              numberOfInputs={4}
              inputContainerStyles={{}}
              inputStyles={styles.otpInput}
              style={styles.otpStyle}
              keyboardType={'phone-pad'}
              onSubmitEditing={() => {
                console.log('code');
              }}
              handleChange={codedata => {
                setCode(codedata);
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
          <TouchableOpacity
            disabled={code.length < 3}
            style={styles.iconBtn}
            onPress={handleSubmit}>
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
        </ScrollView>
      </ImageBackground>
    </View>
  );
}
