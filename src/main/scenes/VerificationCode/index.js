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
import SmoothPinCodeInput from 'react-native-smooth-pincode-input';
import {FONT_FAMILY_NETTO_PRO} from 'resources/styles/fontfamily';
import Toast, {DURATION} from 'react-native-easy-toast';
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
  const styles = getStyles(theme);
  const themeColor = useSelector(state => state.ThemeReducer.color);
  const states = useSelector(state => state.authReducer);
  // console.log('state', states);
  const dispatch = useDispatch();
  let blanktoast = useRef(null);

  const handleSubmit = () => {
    const otpData = {
      email: route.params.toEmail,
      otpCode: Number(code),
    };
    console.log('otpData', otpData);
    dispatch(
      verifyOTP(otpData, result => {
        if (result && result.token) {
          blanktoast.show('Otp verified successfully', 1000);
          setAsyncStorage('token', `Bearer ${result.token}`).then(res => console.log('res', res))
          // navigation.navigate('Color Selection');
          bootstrapAsync()
        } else {
          blanktoast.show('Invalid Otp', 1000);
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
          blanktoast.show(result.message.toString(), 1000);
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
          dispatch(restoreUsertoken(userTokenFromStorage));
          // navigation.navigate("Color Selection")
          navigation.navigate('Face Id');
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
            <SmoothPinCodeInput
              cellStyle={{
                borderBottomWidth: 2,
                borderColor: theme.PRIMARY_BORDER_COLOR,
                marginLeft: wp('2%'),
                marginRight: wp('2%'),
              }}
              cellStyleFilled={{
                borderBottomWidth: 2,
                borderColor: themeColor,
              }}
              cellStyleFocused={{
                borderColor: themeColor,
              }}
              textStyle={{
                fontSize: FONT_SIZE_STANDARD_LARGE,
                color: themeColor,
                fontFamily: FONT_FAMILY_NETTO_PRO,
              }}
              value={code}
              onTextChange={codedata => {
                setCode(codedata);
                if (otpcode === codedata) {
                  bootstrapAsync();
                  // navigation.navigate("Color Selection")
                } else {
                  if (codedata.length == 4) {
                    // blanktoast.show('Invalid Otp', 1000);
                  }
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
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={handleSubmit}
            // onPress={handleSignIn}
          >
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
          <Toast
            position="center"
            ref={ref => {
              blanktoast = ref;
            }}
            style={{backgroundColor: BLACK}}
          />
        </ScrollView>
      </ImageBackground>
    </View>
  );
}
