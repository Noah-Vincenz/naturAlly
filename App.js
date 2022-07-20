import React, { useEffect, useState, useMemo, useReducer } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { Splash } from "./src/main/scenes/Splash";
import { View, Alert, Button, Text, StatusBar, Platform } from "react-native";
import { MyContext } from "./src/main/util/Context";

import { BanksApiUtils } from "./src/util/BanksApiUtils.js";
import { joinPath, base_url, login } from "./src/util/BanksApiUtils";
import { reducer, initialState } from "./src/main/reducer.js";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { getAsyncStorage, setAsyncStorage } from "./src/main/util/StorageHelper.js";
import { removeAsyncStorage } from "./src/main/util/StorageHelper";
import { Screens } from "src/scenes/Screens.js";
import { ScreensTabNavigator, MyDrawer } from "./src/main/scenes/Screens";
import {
  setCustomTextInput,
  setCustomText,
  setCustomTouchableOpacity,
  setCustomScrollView,
  setCustomActivityIndicator,
  setCustomView,
} from "react-native-global-props";
import ReactNativeBiometrics, { BiometryTypes } from 'react-native-biometrics'
import TouchID from "react-native-touch-id";

import {
  FONT_SIZE_STANDARD,
  FONT_WEIGHT_REGULAR,
} from "./src/main/resources/styles/typography";
import {
  createUser,
  createManagementAccessToken,
  createUserAccessToken,
} from "./src/main/util/BanksApiUtils";
import {
  BLACK,
  DARK_BACKGROUND,
  NEON_TURQUOISE,
  GREEN_HOME_DARK,
  WHITE_DARK,
  GREY_DARK,
  GREEN_TARGETS_DARK,
  GREY_EXTRA_DARK,
  GREEN_HOME,
  GREEN_TARGETS,
  ORANGE_RISK,
  ORANGE_RISK_DARK,
} from "./src/main/resources/styles/colours";
import "./src/main/util/i18n.config";

import { LandingNavStack } from "./src/main/scenes/landing/LandingNavStack";

import { ThemeReducer } from "./src/main/util/theme/ThemeReducer";
import { useSelector, useDispatch } from "react-redux";
import { switchTheme } from "./src/main/util/theme/ThemeAction";
import { LightTheme, DarkTheme } from "./src/main/util/theme/Themes";
import MainNavigator from "./src/main/MainNav/MainNavigator";
import { signInUser, signOutManagement, notLoading, signOutUser, getBiometrictype } from "./src/main/util/userReducerAction/userAction";


const Stack = createStackNavigator();
const moment = require("moment");

export default App = () => {
  // const [state, dispatch] = useReducer(reducer, initialState);
  const dispatch = useDispatch()
  const consumerKey = process.env["CONSUMER_KEY"];
  const [fontsLoading, setFontsLoading] = useState(false); // TODO: needs to be changed when the fonts are fixed 
  const [themeLoading, setThemeLoading] = useState(true);
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const userData = useSelector((state) => state.userReducer.userToken);
  const dispatchTheme = useDispatch();
  const rnBiometrics = new ReactNativeBiometrics({ allowDeviceCredentials: true })


  const androidBiometric = async () => {
    //android
    const { available, biometryType } = await rnBiometrics.isSensorAvailable()
    rnBiometrics.createKeys()
      .then((resultObject) => {
        const { publicKey } = resultObject
        // console.log(publicKey)
        //   sendPublicKeyToServer(publicKey)
      })
    if (available && biometryType === BiometryTypes.TouchID || available && biometryType === BiometryTypes.FaceID) {
      return;
    } else if (available && biometryType === BiometryTypes.Biometrics) {
      dispatch(getBiometrictype(BiometryTypes.Biometrics))
    }
  }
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
        if (biometryType === 'FaceID' || biometryType === "TouchID") {
          dispatch(getBiometrictype("FaceID"))
        }
      })
      .catch(error => {

      });
  }
  //
  useEffect(() => {
    /*const loadFonts = async () => {
      Font.loadAsync({ Netto: require("./assets/fonts/nettoPro.ttf") }).then(
        () => {
          const customTextProps = {
            style: {
              fontFamily: "Netto",
              fontSize: FONT_SIZE_STANDARD,
              fontWeight: FONT_WEIGHT_REGULAR,
              color: theme.PRIMARY_TEXT_COLOR,
            },
          };
          setCustomText(customTextProps);
          setCustomTextInput(customTextProps);
          const customButtonProps = {
            style: {
              backgroundColor: theme.PRIMARY_BUTTON_COLOR,
            },
          };
          setCustomTouchableOpacity(customButtonProps);
          const customActivityIndicatorProps = {
            style: {
              color: theme.PRIMARY_TEXT_COLOR,
            },
          };
          setCustomActivityIndicator(customActivityIndicatorProps);
          setFontsLoading(false);
          dispatch({ type: "NOT_LOADING" });
        }
      );
    };
    
    TODO: needs to be changes to smth else than expo
    
    */

    const loadTheme = async () => {
      getAsyncStorage("themeMode").then((currentThemeMode) => {
        console.log("The current Theme is: " + currentThemeMode);
        if (currentThemeMode === "Dark") {
          dispatchTheme(switchTheme(DarkTheme));
          setThemeLoading(false);
          dispatch(notLoading());
        } else if (currentThemeMode === "Light") {
          dispatchTheme(switchTheme(LightTheme));
          setThemeLoading(false);
          dispatch(notLoading());
        } else {
          setAsyncStorage("themeMode", "Dark");
          dispatchTheme(switchTheme(DarkTheme));
          setThemeLoading(false);
          dispatch(notLoading());
        }
      });
    };

    // loadFonts();
    loadTheme();

    // Fetch the token from storage then navigate to our appropriate place
    // the loading screen will be unmounted and thrown away
    //TODO: uncomment once BanksAPI access is reenabled
    // const bootstrapAsync = async () => {
    //   getAsyncStorage('managementToken')
    //     .then((managementAccessTokenFromStorage) => {
    //       if (managementAccessTokenFromStorage == null || managementAccessTokenFromStorage == undefined) { // create new token on startup
    //         // createManagementAccessToken(consumerKey)
    //         // .then((newManagementAccessToken) => {
    //         //   // setAsyncStorage('managementToken', newManagementAccessToken)
    //         //   // dispatch({ type: 'RESTORE_MANAGEMENTTOKEN', managementToken: newManagementAccessToken }); 
    //         // });
    //       } else { // management access token exists in storage
    //         if (hasExpired(managementAccessTokenFromStorage.validTo)) { // create new token on startup
    //           createManagementAccessToken(consumerKey)
    //             .then((newManagementAccessToken) => {
    //               setAsyncStorage('managementToken', newManagementAccessToken)
    //               dispatch({ type: 'RESTORE_MANAGEMENTTOKEN', managementToken: newManagementAccessToken });
    //             });
    //         } else {
    //           console.log('Found management access token that is still valid for more than 10 minutes');
    //           dispatch({ type: 'RESTORE_MANAGEMENTTOKEN', managementToken: managementAccessTokenFromStorage });
    //         }
    //       }
    //     });
    //   getAsyncStorage('User_data')
    //     .then((userTokenFromStorage) => {
    //       console.log('data', userTokenFromStorage);
    //       if (userTokenFromStorage != null && userTokenFromStorage != undefined) {
    //         console.log(`user token to restore: ${userTokenFromStorage.access_token} with validTo: ${userTokenFromStorage.validTo}`);
    //         dispatch({ type: 'RESTORE_USERTOKEN', User_data: userTokenFromStorage });
    //       }
    //     });
    // };
    // bootstrapAsync();
    if (Platform.OS === "android") {
      androidBiometric()
    }
    else {
      iosBiometric()
    }
  }, []);

  const authContext = useMemo(
    () => ({
      signIn: async (data) => {
        console.log(
          `Login credentials submitted: ${data.username}, ${data.password}`
        );
        // we can assume there is a valid management access token already (see useEffect above)
        // and that there is no valid user token, otherwise user would have been directly forwarded to main screen
        createUserAccessToken(
          data.username,
          data.password,
          consumerKey,
          dispatch
        ).then((newUserAccessToken) => {
          if (newUserAccessToken == null || newUserAccessToken == undefined) {
            dispatch({ type: "NOT_LOADING" });
            Alert.alert(
              "Authentication Error",
              "User could not be logged in.\nPlease ensure username and password are correct or sign up.",
              [{ text: "OK" }],
              { cancelable: false }
            );
          } else {
            console.log(
              `Created new user access token ${newUserAccessToken.access_token}`
            );
            setAsyncStorage("User_data", newUserAccessToken);
            dispatch(signInUser(newUserAccessToken))
            // dispatch({ type: "SIGN_IN_USER", User_data: newUserAccessToken });
          }
        });
      },
      signUp: async (data) => {
        console.log(
          `Signup credentials submitted: ${data.username}, ${data.password}`
        );
        // we can assume there is a valid management access token already (see useEffect above)
        // check if user already exists so we do not recreate the user credentials
        createUserAccessToken(
          data.username,
          data.password,
          consumerKey,
          dispatch
        ).then((existingUserAccessToken) => {
          if (
            existingUserAccessToken == null ||
            existingUserAccessToken == undefined
          ) {
            // user does not yet exist
            getAsyncStorage("managementToken").then(
              (managementAccessTokenFromStorage) => {
                createUser(
                  managementAccessTokenFromStorage,
                  data.username,
                  data.password
                ).then(() => {
                  console.log("Created user.");
                  createUserAccessToken(
                    consumerKey,
                    data.username,
                    data.password,
                    dispatch
                  ).then((newUserAccessToken) => {
                    console.log(
                      `User logged in with ${newUserAccessToken.access_token}`
                    );
                    setAsyncStorage("User_data", newUserAccessToken);
                    dispatch(signInUser(newUserAccessToken))
                    // dispatch({
                    //   type: "SIGN_IN_USER",
                    //   User_data: newUserAccessToken,
                    // });
                  });
                });
              }
            );
          } else {
            // user already exists
            dispatch({ type: "NOT_LOADING" });
            Alert.alert(
              "Authentication Error",
              "User credentials already exist.\nPlease sign in.",
              [{ text: "OK" }],
              { cancelable: false }
            );
          }
        });
      },
      signOut: () => {
        removeAsyncStorage("managementToken").then((bool) => {
          console.log(`signed out management access: ${bool}`);
          dispatch(signOutManagement())
          // dispatch({ type: "SIGN_OUT_MANAGEMENT" });
        });

        getAsyncStorage('User_data')
          .then((userTokenFromStorage) => {

            if (userTokenFromStorage != null && userTokenFromStorage != undefined) {
              userTokenFromStorage.loggedIn = false
              setAsyncStorage('User_data', userTokenFromStorage).then((data) => {
                dispatch(signOutUser())
                // navigation.navigate("Color Selection")
                console.log(data);
              })
            }
          });
        // setAsyncStorage("User_data", userData).then((data) => {
        //   console.log(`signed out user access: ${data}`);
        //   // dispatch({ type: "SIGN_OUT_USER" });
        //   dispatch(signOutUser())
        // });
      },
      signInGoogle: async () => {
        try {

          setAsyncStorage("User_data", "googleAccessToken");
          dispatch(signInUser('googleAccessToken'))
          // dispatch({ type: "SIGN_IN_USER", User_data: "googleAccessToken" });
        }
        catch (error) {
          console.log(error);
        }
      },
    }),
    []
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

  return (

    <MyContext.Provider value={authContext}>
      <StatusBar
        backgroundColor={theme.PRIMARY_BACKGROUND_COLOR}
        barStyle={theme.mode === "Light" ? "dark-content" : "light-content"}
      />
      {/* <NavigationContainer theme={MyDarkTheme}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {state.isLoading || fontsLoading || themeLoading ? (
            <Stack.Screen name="Splash Screen" component={Splash} />
          ) : state.User_data == null ? (
            <Stack.Screen
              name="LandingNavStack"
              component={LandingNavStack}
              options={{
                title: "",
                headerBackTitle: "null",
                headerBackTitleVisible: false,
              }}
            />
          )
            : (
              <Stack.Screen name="Main Tabs" component={MyDrawer} />
            )}
        </Stack.Navigator>
      </NavigationContainer> */}
      <MainNavigator />
    </MyContext.Provider>

  );
};

function getCurrentDateTime() {
  const options = {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "Europe/Berlin",
  };
  const currentDtStr = new Date().toLocaleString("de-DE", options);
  const arr = currentDtStr.split(", ");
  const dArr = arr[0].split(".");
  const day = dArr[0];
  const month = dArr[1] - 1;
  const year = dArr[2];
  const tArr = arr[1].split(":");
  const hour = tArr[0];
  const minute = tArr[1];
  const second = tArr[2];
  return new Date(year, month, day, hour, minute, second);
}

function hasExpired(validTo) {
  const expiryDt = new Date(moment(validTo, "YYYY-MM-DD hh:mm:ss"));
  const currentDt = getCurrentDateTime();
  const TEN_MIN = 10 * 60 * 1000;
  return expiryDt - currentDt < TEN_MIN;
}
