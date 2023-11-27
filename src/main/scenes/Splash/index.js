import React, {useState, useEffect, useReducer} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  SafeAreaView,
  Text,
  Image,
  View,
  ImageBackground,
  StyleSheet,
  Platform,
} from 'react-native';
import {getStyles} from './style';
import {getAsyncStorage, setAsyncStorage} from '../../util/StorageHelper';
import ReactNativeBiometrics, {BiometryTypes} from 'react-native-biometrics';
import TouchID from 'react-native-touch-id';

export const Splash = ({navigation}) => {
  const dispatch = useDispatch();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const rnBiometrics = new ReactNativeBiometrics({
    allowDeviceCredentials: true,
  });
  const optionalConfigObject = {
    title: 'Authentication', // Android
    imageColor: '#c4c4c4', // Android
    imageErrorColor: '#ff0000', // Android
    sensorDescription: '', // Android
    sensorErrorDescription: 'Failed', // Android
    cancelText: 'Cancel', // Android
    fallbackLabel: 'Show Passcode', // iOS (if empty, then label is hidden)
    unifiedErrors: true, // use unified error messages (default false)
    passcodeFallback: true, // iOS - allows the device to fall back to using the passcode, if faceid/touch is not available. this does not mean that if touchid/faceid fails the first few times it will revert to passcode, rather that if the former are not enrolled, then it will use the passcode.
  };

  const androidBiometric = async userTokenFromStorage => {
    let epochTimeSeconds = Math.round(new Date().getTime() / 1000).toString();
    let payload = epochTimeSeconds + 'some message';
    const {available, biometryType} = await rnBiometrics.isSensorAvailable();
    rnBiometrics.createKeys().then(resultObject => {
      const {publicKey} = resultObject;
      console.log(publicKey);
    });
    if (
      (available && biometryType === BiometryTypes.TouchID) ||
      (available && biometryType === BiometryTypes.FaceID)
    ) {
      return;
    } else if (available && biometryType === BiometryTypes.Biometrics) {
      rnBiometrics.biometricKeysExist().then(resultObject => {
        const {keysExist} = resultObject;

        if (keysExist) {
          rnBiometrics
            .createSignature({
              promptMessage: 'Sign in',
              payload: payload,
            })
            .then(resultObject => {
              const {success, signature} = resultObject;

              if (success) {
                navigationFunc(userTokenFromStorage);
              }
            });
        } else {
          console.log('Keys do not exist or were deleted');
        }
      });
    } else {
      console.log('Biometrics not supported', biometryType);
    }
  };

  const iosBiometric = userTokenFromStorage => {
    TouchID.isSupported(optionalConfigObject)
      .then(biometryType => {
        console.log('biometryType', biometryType);
        if (biometryType === 'FaceID' || biometryType === 'TouchID') {
          touchIdFunc(userTokenFromStorage);
        } else {
          touchIdFunc(userTokenFromStorage);
        }
      })
      .catch(error => {
        console.log('iosBiometric error', error);
      });
  };

  const touchIdFunc = userTokenFromStorage => {
    TouchID.authenticate('', optionalConfigObject)
      .then(success => {
        if (success) {
          navigationFunc(userTokenFromStorage);
        }
      })
      .catch(err => {
        console.log('touchIdFunc error', err);
      });
  };

  const navigationFunc = userTokenFromStorage => {
    setTimeout(() => {
      if (userTokenFromStorage.profileCompleted === false) {
        navigation.replace('RootNavigator', {
          screen: 'LandingNavStack',
        }); // 'replace' - move forward to LandingNavStack and remove this splash screen from stack to avoid being able to go back
      } else {
        navigation.replace('RootNavigator', {
          screen: 'Main Tabs',
        }); // 'replace' - move forward to LandingNavStack and remove this splash screen from stack to avoid being able to go back
      }
    }, 4000);
  };

  useEffect(() => {
    const bootstrapAsync = async () => {
      getAsyncStorage('User_data').then(userTokenFromStorage => {
        if (
          userTokenFromStorage !== null &&
          userTokenFromStorage !== undefined
        ) {
          if (
            userTokenFromStorage &&
            userTokenFromStorage.isBiometrySet === 'Yes' &&
            userTokenFromStorage.loggedIn === true
          ) {
            Platform.OS === 'android'
              ? androidBiometric(userTokenFromStorage)
              : iosBiometric(userTokenFromStorage);
          } else {
            navigationFunc(userTokenFromStorage);
          }
        } else {
          setTimeout(() => {
            navigation.replace('RootNavigator', {
              screen: 'LandingNavStack',
            }); // 'replace' - move forward to LandingNavStack and remove this splash screen from stack to avoid being able to go back
          }, 4000);
        }
      });
    };
    bootstrapAsync();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} testID="@SplashScreen">
      <ImageBackground
        testID="@ImageBG"
        source={require('resources/img/splash-background.png')}
        resizeMode="cover"
        style={{flex: 1}}>
        <View style={styles.imageContainer}>
          {theme.mode === 'Dark' ? (
            <Image
              source={require('resources/img/naturAlly-logo-dark.png')}
              style={styles.image}
            />
          ) : (
            <Image
              source={require('resources/img/naturAlly-logo-light.png')}
              style={styles.image}
            />
          )}
        </View>
        <View style={styles.textContainer} testID="@BottomView">
          <Text style={styles.textnaturally}>naturAlly</Text>
          <Text style={styles.textnaturallysecond}>Aktiengesellschaft</Text>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};
