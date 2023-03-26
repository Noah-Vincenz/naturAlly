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

import OTPInputView from '@twotalltotems/react-native-otp-input'

import { FONT_FAMILY_NETTO_PRO } from 'resources/styles/fontfamily';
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
} from "../../state/auth/action-creator";

export function VerificationCode({navigation, route}) {
  const [otpcode, setOtpCode] = useState(route?.params?.otp);
  const [forgotPass, setForgotPass] = useState(false);
  const [code, setCode] = useState('');
  const [resendCode, setResendCode] = useState('');
  const theme = useSelector(state => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const [clickevnt, setclickevent] = useState(false);
  const themeColor = useSelector(state => state.ThemeReducer.color);
  const states = useSelector(state => state.authReducer);
  const styles = getStyles(theme, themeColor);
  const dispatch = useDispatch();

  const handleSubmit = (handlecode) => {
    // const otpData = {
    //   email: route.params.toEmail,
    //   otpCode: clickevnt ? Number(handlecode) : Number(code),
    // };
    // console.log("jhbdccb", {
    //   email: route.params.toEmail,
    //   otpCode: clickevnt ? Number(handlecode) : Number(code),
    // });
    // console.log("good to go otp")
    // dispatch(
    //   verifyOTP(otpData, result => {
    //     if (result && result.token) {
    //       Toast.show({
    //         type: 'customToast',
    //         text1: 'Otp verified successfully',
    //       });
    //       setAsyncStorage('token', `Bearer ${result.token}`);
    //       // navigation.navigate('Color Selection');
    //       bootstrapAsync();
    //     } else {
    //       Toast.show({
    //         type: 'customToast',
    //         text1: 'Invalid Otp',
    //       });
    //     }
    //   }),
    // );
  };


  const handleOTP = (code) => {
    console.log("k")
    const otpData = {
      email: route.params.toEmail,
      otpCode:
        Number(code),
    };
    console.log("otp data", otpData)
    dispatch(
      verifyOTP(otpData, result => {
       console.log("token+ OTP", result.token)
        if (!result.token) {
         
          Toast.show({
            type: "customToast",
            text1: "Invalid OTP. Please try again",
          });
         
        }
         else {
          setAsyncStorage("token", `Bearer ${result.token}`);
         
          bootstrapAsync();
          Toast.show({
            type: "customToast",
            text1: " OTP Verified successfully",
          });
        }
      })
    );
  }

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
      resendOTP(otpData, (result) => {
        if (result && result.message) {
          Toast.show({
            type: "customToast",
            text1: result.message.toString(),
          });
        }
      })
    );
  };


  const bootstrapAsync = async () => {
    if (forgotPass) {
      navigation.navigate("New Password");
    } else {
      getAsyncStorage("User_data").then((userTokenFromStorage) => {
        if (userTokenFromStorage != null && userTokenFromStorage != undefined) {
          const setData = {
            ...userTokenFromStorage,
            loggedIn: true,
          };
          dispatch(restoreUsertoken(setData));
          console.log("bootstrapAsync++++");
          setAsyncStorage("User_data", setData).then((_) => {
            console.log("user OTP",setData)
            navigation.navigate("Face Id");
          });
        }
      });
    }
  };
  return (
    <View style={styles.safeArea} testID="@VerificationCodeScreen">
      <ImageBackground
        testID="@ImgBG"
        source={require("resources/img/login-background.png")}
        resizeMode="cover"
        style={{ flex: 1 }}>
        <ScrollView>
          <View style={styles.LogoImageContainer}>
            {theme.mode === "Dark" ? (
              <Image
                source={require("resources/img/naturAlly-logo-dark.png")}
                style={styles.imageLogo}
              />
            ) : (
              <Image
                source={require("resources/img/naturAlly-logo-light.png")}
                style={styles.imageLogo}
              />
            )}
          </View>
          <Text style={styles.HeadingText}>
            {t("VerificationCode.HeadingText")}
          </Text>
          <View style={styles.paragraphContainer}>
            <Text style={styles.paragraphText}>
              {t("VerificationCode.ParagraphText")}
            </Text>
          </View>
          <View style={styles.otpinputcontainer}   testID="@OTPInput">
            {/* <OtpInputs
              testID="@OTPInput"

              // handleChange={code}
              numberOfInputs={4}
              inputContainerStyles={{}}
              inputStyles={styles.otpInput}
              style={styles.otpStyle}
              keyboardType={'phone-pad'}
              // onSubmitEditing={() => {
              //   console.log('code');
              // }}
              handleChange={code => {
                if (code.length === 4) {
                  // setCode(code);
                  setclickevent(true)
                  handleSubmit(code)
                } else {
                  setCode(code);
                }
              }}

            /> */}
            <OTPInputView
              // testID="@OTPInput"

              style={styles.otpStyle}
              // code={code}
              autoFocusOnLoad
              onCodeChanged={code}
              codeInputFieldStyle={styles.underlineStyleBase}
              codeInputHighlightStyle={styles.underlineStyleHighLighted}
              editable={true}
              keyboardType={'number-pad'}
              pinCount={4}
              onCodeFilled={(code => {

                if (code.length === 4) {
                  //setCode(code);

                  handleOTP(code)
                  console.log("otp is this ", code)
                } else {
                  Toast.show({
                    type: "customToast",
                    text1: "Invalid Otp",
                  });
                }
              })}

            />
          </View>
          <TouchableOpacity
            style={styles.bottomLinkContainer}
            onPress={handleLinkPress}
          >
            <Text style={styles.bottomLinkText}>
              {t("VerificationCode.BottomLink")}{" "}
              <Text
                style={{
                  color: themeColor,
                }}
              >
                {t("VerificationCode.BottomActiveLink")}
              </Text>
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={handleSubmit}>
            {themeColor === theme.GREEN_MERCURY ? (
              <Image
                source={require("resources/img/next-btn-green-icon.png")}
                style={styles.imageIcon}
              />
            ) : themeColor === theme.YELLOW_VENUS ? (
              <Image
                source={require("resources/img/next-btn-yellow-icon.png")}
                style={styles.imageIcon}
              />
            ) : themeColor === theme.BLUE_EARTH ? (
              <Image
                source={require("resources/img/next-btn-blue-icon.png")}
                style={styles.imageIcon}
              />
            ) : themeColor === theme.RED_MARS ? (
              <Image
                source={require("resources/img/next-btn-pink-icon.png")}
                style={styles.imageIcon}
              />
            ) : (
              <Image
                source={require("resources/img/next-btn-icon.png")}
                style={styles.imageIcon}
              />
            )}
          </TouchableOpacity>
        </ScrollView>
      </ImageBackground>
    </View>
  );
}
