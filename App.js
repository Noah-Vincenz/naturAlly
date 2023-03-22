import React, {useEffect, useState, useMemo} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {Alert, StatusBar, Text, View, Modal,StyleSheet, TouchableOpacity} from 'react-native';
import {MyContext} from './src/main/util/Context';

import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  getAsyncStorage,
  setAsyncStorage,
  removeAsyncStorage
} from './src/main/util/StorageHelper.js';
import Toast, {BaseToast, ErrorToast} from 'react-native-toast-message';
import {reducer, initialState} from './src/main/reducer.js';

import {createUser, createUserAccessToken} from './src/main/util/BanksApiUtils';
import {BanksApiUtils} from './src/util/BanksApiUtils.js';
// import {joinPath, base_url, login} from './src/util/BanksApiUtils';

import {WHITE_DARK, ORANGE_RISK} from './src/main/resources/styles/colours';
import './src/main/util/i18n.config';

import {useSelector, useDispatch} from 'react-redux';
import {switchTheme} from './src/main/state/theme/action-creator';
import {LightTheme, DarkTheme} from './src/main/util/theme/Themes';
import MainNavigator from './src/main/MainNav/MainNavigator';
import {
  signInUser,
  signOutManagement,
  notLoading,
  signOutUser,
  login
} from './src/main/state/auth/action-creator';
import {Screens} from 'src/scenes/Screens.js';
import {ScreensTabNavigator, MyDrawer} from './src/main/scenes/Screens';
import {
  setCustomTextInput,
  setCustomText,
  setCustomTouchableOpacity,
  setCustomScrollView,
  setCustomActivityIndicator,
  setCustomView,
} from 'react-native-global-props';
import ReactNativeBiometrics, {BiometryTypes} from 'react-native-biometrics';
import TouchID from 'react-native-touch-id';
import { AppState, BackHandler } from 'react-native';
import {clearLoginUserData} from './src/main/database/DatabaseConfig';
import {getBiometrictype} from './src/main/state/auth/action-creator';
import {FONT_FAMILY_NETTO_PRO} from './src/main/resources/styles/fontfamily';
import {FONT_SIZE_EXTRA_SMALL} from './src/main/resources/styles/typography';

const Stack = createStackNavigator();
const moment = require('moment');

export default App = ({navigation}) => {
  // const [state, dispatch] = useReducer(reducer, initialState);
  const dispatch = useDispatch();
  const consumerKey = process.env['CONSUMER_KEY'];
  const [fontsLoading, setFontsLoading] = useState(false); // TODO: needs to be changed when the fonts are fixed
  const [themeLoading, setThemeLoading] = useState(true);
  const theme = useSelector(state => state.ThemeReducer.theme);
  const userData = useSelector(state => state.authReducer.userToken);
  const dispatchTheme = useDispatch();

  const [modalVisible, setModalVisible] = useState(false);

  const rnBiometrics = new ReactNativeBiometrics({
    allowDeviceCredentials: true,
  });

  const [authenticated, setAuthenticated] = useState(false);

 


  const androidBiometric = async () => {
    //android
    const {available, biometryType} = await rnBiometrics.isSensorAvailable();
    rnBiometrics.createKeys().then(resultObject => {
      const {publicKey} = resultObject;
    });
    if (
      (available && biometryType === BiometryTypes.TouchID) ||
      (available && biometryType === BiometryTypes.FaceID)
    ) {
      return;
    } else if (available && biometryType === BiometryTypes.Biometrics) {
      rnBiometrics.simplePrompt({
        promptMessage:
          'Enter phone screen lock pattern, PIN, password or fingerprint',
        cancelButtonText: '',
      }).then((success) => {

        // const backHandler = BackHandler.addEventListener(
        //   'hardwareBackPress',
        //   backAction,
        // );
        console.log("succcess++++",success)
        if(success.success == true){
          getAsyncStorage('userInfo').then(userInfo => {
    
            const loginData = userInfo
      
            dispatch(
              login(loginData, result => {
                if (result && result.token) {
                  dispatch(signInUser(result.token));
                  setAsyncStorage('token', `Bearer ${result.token}`);
                  console.log("response+++data", loginData, result)
                  Toast.show({
                    type: 'customToast',
                    text1: 'Login Success',
                  });
                  // saveDataToLocal(result.user);
                } else {
                  Toast.show({
                    type: 'customToast',
                    text1: result.message ? result.message : 'Login Failed',
                  });
      
                }
              }),
            ); 
          })
        }
        else{ 
          setModalVisible(true)
           BackHandler.exitApp()
        }
      
      }).catch((error) =>{

        console.log("error-=-=-=", error)

       })
      dispatch(getBiometrictype(BiometryTypes.Biometrics));
    }
  };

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


  const iosBiometric = () => {
    //ios
    TouchID.isSupported(optionalConfigObject)
      .then(biometryType => {
        if (biometryType === 'FaceID' || biometryType === 'TouchID') {
          rnBiometrics.simplePrompt({
            promptMessage:
              'Enter phone screen lock pattern, PIN, password or fingerprint',
              fallbackPromptMessage: 'OOPS! Wrong Password',
            }).then((success) => {
      console.log("success________",success)
      if(success.success == true){
       
     getAsyncStorage('userInfo').then(userInfo => {
    
      const loginData = userInfo

      dispatch(
        login(loginData, result => {
          if (result && result.token) {
            dispatch(signInUser(result.token));
            setAsyncStorage('token', `Bearer ${result.token}`);
            console.log("response+++data", loginData, result)
            Toast.show({
              type: 'customToast',
              text1: 'Login Success',
            });
            // saveDataToLocal(result.user);
          } else {
            Toast.show({
              type: 'customToast',
              text1: result.message ? result.message : 'Login Failed',
            });

          }
        }),
      ); 
    })}
            else{
             
              setModalVisible(true)
              // navigation.navigate('Exit Screen')
            }
            }).catch((error) =>{
              console.log("error______", error)
              setModalVisible(true)
            })
          
          dispatch(getBiometrictype('FaceID'));
        }
        
      })
      .catch(error => {
        // setAuthenticated(false);
        // Alert.alert(
        //   'Authentication Failed',
        //   error.message,
        //   [{ text: 'OK', onPress: () => console.log('OK Pressed') }],
        //   { cancelable: false }
        // );
        // alert("skjcbskcsbcjbscge")
      
      });
  };
  //
  useEffect(() => {
    const loadTheme = async () => {
      getAsyncStorage('themeMode').then(currentThemeMode => {
        if (currentThemeMode === 'Dark') {
          dispatchTheme(switchTheme(DarkTheme));
          setThemeLoading(false);
          dispatch(notLoading());
        } else if (currentThemeMode === 'Light') {
          dispatchTheme(switchTheme(LightTheme));
          setThemeLoading(false);
          dispatch(notLoading());
        } else {
          setAsyncStorage('themeMode', 'Dark');
          dispatchTheme(switchTheme(DarkTheme));
          setThemeLoading(false);
          dispatch(notLoading());
        }
      });
    };

    // loadFonts();
    loadTheme();



    if (Platform.OS === 'android') {
      androidBiometric();
    } else {
       iosBiometric();
    }
  }, []);

  const authContext = useMemo(
    () => ({
      signIn: async data => {
        // we can assume there is a valid management access token already (see useEffect above)
        // and that there is no valid user token, otherwise user would have been directly forwarded to main screen
        createUserAccessToken(
          data.username,
          data.password,
          consumerKey,
          dispatch,
        ).then(newUserAccessToken => {
          if (newUserAccessToken == null || newUserAccessToken == undefined) {
            dispatch({type: 'NOT_LOADING'});
            Alert.alert(
              'Authentication Error',
              'User could not be logged in.\nPlease ensure username and password are correct or sign up.',
              [{text: 'OK'}],
              {cancelable: false},
            );
          } else {
            setAsyncStorage('User_data', newUserAccessToken);
            dispatch(signInUser(newUserAccessToken));
            // dispatch({ type: "SIGN_IN_USER", User_data: newUserAccessToken });
          }
        });
      },
      signUp: async data => {
        // we can assume there is a valid management access token already (see useEffect above)
        // check if user already exists so we do not recreate the user credentials
        createUserAccessToken(
          data.username,
          data.password,
          consumerKey,
          dispatch,
        ).then(existingUserAccessToken => {
          if (
            existingUserAccessToken == null ||
            existingUserAccessToken == undefined
          ) {
            // user does not yet exist
            getAsyncStorage('managementToken').then(
              managementAccessTokenFromStorage => {
                createUser(
                  managementAccessTokenFromStorage,
                  data.username,
                  data.password,
                ).then(() => {
                  createUserAccessToken(
                    consumerKey,
                    data.username,
                    data.password,
                    dispatch,
                  ).then(newUserAccessToken => {
                    setAsyncStorage('User_data', newUserAccessToken);
                    dispatch(signInUser(newUserAccessToken));
                  });
                });
              },
            );
          } else {
            // user already exists
            dispatch({type: 'NOT_LOADING'});
            Alert.alert(
              'Authentication Error',
              'User credentials already exist.\nPlease sign in.',
              [{text: 'OK'}],
              {cancelable: false},
            );
          }
        });
      },
      signOut: () => {
        removeAsyncStorage('managementToken').then(bool => {
          dispatch(signOutManagement());
        });

        getAsyncStorage('User_data').then(userTokenFromStorage => {
          if (
            userTokenFromStorage != null &&
            userTokenFromStorage != undefined
          ) {
            userTokenFromStorage.loggedIn = false;
            setAsyncStorage('User_data', userTokenFromStorage).then(data => {
              dispatch(signOutUser());
            });
          }
        });
      },
      signInGoogle: async () => {
        try {
          setAsyncStorage('User_data', 'googleAccessToken');
          dispatch(signInUser('googleAccessToken'));
          // dispatch({ type: "SIGN_IN_USER", User_data: "googleAccessToken" });
        } catch (error) {
          console.log(error);
        }
      },
    }),
    [],
  );

  // once app is installed on phone, we want to enable users to be able to set dark / light mode from settings
  // can then make use of useTheme and check if 'light' or 'dark'
  // see: https://reactnavigation.org/docs/themes/
  const MyDarkTheme = {
    dark: true,
    colors: {
      primary: ORANGE_RISK, // header buttons
      secondary: ORANGE_RISK, // header buttons
      background: theme.PRIMARY_BACKGROUND_COLOR,
      card: theme.PRIMARY_BACKGROUND_COLOR, // header and footer
      text: theme.PRIMARY_TEXT_COLOR,
      border: theme.PRIMARY_BORDER_COLOR, // border of header and footer
      notification: WHITE_DARK,
    },
  };

  const toastConfig = {
    /*
      Overwrite 'success' type,
      by modifying the existing `BaseToast` component
    */
    success: props => (
      <BaseToast
        {...props}
        // style={{borderLeftColor: 'green'}}
        contentContainerStyle={{paddingHorizontal: 15}}
        text1Style={{
          fontSize: FONT_SIZE_EXTRA_SMALL,
          color: theme.PRIMARY_TEXT_COLOR,
          fontFamily: FONT_FAMILY_NETTO_PRO,
        }}
      />
    ),
    /*
      Overwrite 'error' type,
      by modifying the existing `ErrorToast` component
    */
    error: props => (
      <ErrorToast
        {...props}
        text1Style={{
          fontSize: FONT_SIZE_EXTRA_SMALL,
          color: theme.PRIMARY_TEXT_COLOR,
          fontFamily: FONT_FAMILY_NETTO_PRO,
        }}
        text2Style={{}}
        style={{
          backgroundColor: theme.PRIMARY_BACKGROUND_COLOR,
          borderLeftColor: 'red',
        }}
      />
    ),
    customToast: ({text1, props}) => (
      <View
        style={{
          backgroundColor: theme.PRIMARY_BACKGROUND_COLOR,
          padding: 10,
        }}>
        <Text
          style={{
            fontSize: FONT_SIZE_EXTRA_SMALL,
            color: theme.PRIMARY_TEXT_COLOR,
            fontFamily: FONT_FAMILY_NETTO_PRO,
          }}>
          {text1}
        </Text>
      </View>
    ),
  };

  return (
   <>
      
    <MyContext.Provider value={authContext}>
      <StatusBar
        backgroundColor={theme.PRIMARY_BACKGROUND_COLOR}
        barStyle={theme.mode === 'Light' ? 'dark-content' : 'light-content'}
      />

      <MainNavigator />
      <Toast visibilityTime={1500} position={'bottom'} config={toastConfig} />
     <View>
     <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert('Modal has been closed.');
          setModalVisible(!modalVisible);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>
             
            To continue please restart the application.
            </Text>
            {/* <Pressable
              style={[styles.button, styles.buttonClose]}
              onPress={() => setModalVisible(!modalVisible)}>
              <Text style={styles.textStyle}>Hide Modal</Text>
            </Pressable> */}
          </View>
        </View>
      </Modal>
     </View>

    </MyContext.Provider>
    </>
   
  );
};

function getCurrentDateTime() {
  const options = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'Europe/Berlin',
  };
  const currentDtStr = new Date().toLocaleString('de-DE', options);
  const arr = currentDtStr.split(', ');
  const dArr = arr[0].split('.');
  const day = dArr[0];
  const month = dArr[1] - 1;
  const year = dArr[2];
  const tArr = arr[1].split(':');
  const hour = tArr[0];
  const minute = tArr[1];
  const second = tArr[2];
  return new Date(year, month, day, hour, minute, second);
}

function hasExpired(validTo) {
  const expiryDt = new Date(moment(validTo, 'YYYY-MM-DD hh:mm:ss'));
  const currentDt = getCurrentDateTime();
  const TEN_MIN = 10 * 60 * 1000;
  return expiryDt - currentDt < TEN_MIN;
}


const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    color:"black"
  },
});