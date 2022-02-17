import React, { useEffect, useState, useMemo, useReducer } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { SignInScreen } from "src/scenes/SignInScreen.js";
import { SplashScreen } from "src/scenes/SplashScreen.js";
import { View, Alert, Button, Text, StatusBar } from "react-native";
import { State } from "react-native-gesture-handler";
import { MyContext } from "src/util/Context";
import { Provider as StoreProvider } from "react-redux";
import { BanksApiUtils } from "src/util/BanksApiUtils.js";
import { joinPath, base_url, login } from "src/util/BanksApiUtils";
import { reducer, initialState } from "src/reducer.js";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getAsyncStorage, setAsyncStorage } from "src/util/StorageHelper.js";
import { removeAsyncStorage } from "src/util/StorageHelper";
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
import * as Font from "expo-font";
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
import { authorize } from "react-native-app-auth";
import { LandingNavStack } from "./src/main/scenes/landing/LandingNavStack";
import { Provider } from "react-redux";
import { createStore, applyMiddleware, combineReducers } from "redux";
import thunk from "redux-thunk";
import { ThemeReducer } from "./src/main/util/theme/ThemeReducer";
import { useSelector, useDispatch } from "react-redux";
import { switchTheme } from "./src/main/util/theme/ThemeAction";
import { LightTheme, DarkTheme } from "./src/main/util/theme/Themes";

const Stack = createStackNavigator();
const moment = require("moment");
//const store = createStore(combineReducers({ThemeReducer}), applyMiddleware(thunk))

export default App = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const consumerKey = process.env["CONSUMER_KEY"];
  const [fontsLoading, setFontsLoading] = useState(true);
  const [themeLoading, setThemeLoading] = useState(true);
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const dispatchTheme = useDispatch();

  const config = {
    //TODO: currently using Jakobs private account for testing -> have to create a company Account
    //currently using google as OAuth2 Provider can be changed later
    issuer: "https://accounts.google.com",
    clientId:
      "859146213876-19qn1pb3n5u0f655h3tms8uttq8k9pn9.apps.googleusercontent.com",
    redirectUrl: "com.naturally.auth:/App",
    scopes: ["openid", "profile", "email"],
  };

  useEffect(() => {
    const loadFonts = async () => {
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

    const loadTheme = async () => {
      getAsyncStorage("themeMode").then((currentThemeMode) => {
        console.log("The current Theme is: " + currentThemeMode);
        if (currentThemeMode === "Dark") {
          dispatchTheme(switchTheme(DarkTheme));
          setThemeLoading(false);
          dispatch({ type: "NOT_LOADING" });
        } else if (currentThemeMode === "Light") {
          dispatchTheme(switchTheme(LightTheme));
          setThemeLoading(false);
          dispatch({ type: "NOT_LOADING" });
        } else {
          setAsyncStorage("themeMode", "Dark");
          dispatchTheme(switchTheme(DarkTheme));
          setThemeLoading(false);
          dispatch({ type: "NOT_LOADING" });
        }
      });
    };

    loadFonts();
    loadTheme();

    // Fetch the token from storage then navigate to our appropriate place
    // the loading screen will be unmounted and thrown away
    /* TODO: uncomment once BanksAPI access is reenabled
    const bootstrapAsync = async () => {
      getAsyncStorage('managementToken')
      .then((managementAccessTokenFromStorage) => { 
        if (managementAccessTokenFromStorage == null || managementAccessTokenFromStorage == undefined) { // create new token on startup
          createManagementAccessToken(consumerKey)
          .then((newManagementAccessToken) => {
            setAsyncStorage('managementToken', newManagementAccessToken)
            dispatch({ type: 'RESTORE_MANAGEMENTTOKEN', managementToken: newManagementAccessToken }); 
          });
        } else { // management access token exists in storage
          if (hasExpired(managementAccessTokenFromStorage.validTo)) { // create new token on startup
            createManagementAccessToken(consumerKey)
            .then((newManagementAccessToken) => {
              setAsyncStorage('managementToken', newManagementAccessToken)
              dispatch({ type: 'RESTORE_MANAGEMENTTOKEN', managementToken: newManagementAccessToken }); 
            });
          } else {
            console.log('Found management access token that is still valid for more than 10 minutes');
            dispatch({ type: 'RESTORE_MANAGEMENTTOKEN', managementToken: managementAccessTokenFromStorage }); 
          }
        }
      }); 
      getAsyncStorage('userToken')
      .then((userTokenFromStorage) => { 
        if (userTokenFromStorage != null && userTokenFromStorage != undefined) {
          console.log(`user token to restore: ${userTokenFromStorage.access_token} with validTo: ${userTokenFromStorage.validTo}`); 
        }
        dispatch({ type: 'RESTORE_USERTOKEN', userToken: userTokenFromStorage }); 
      });
    };
    bootstrapAsync();
    */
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
            setAsyncStorage("userToken", newUserAccessToken);
            dispatch({ type: "SIGN_IN_USER", userToken: newUserAccessToken });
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
                    setAsyncStorage("userToken", newUserAccessToken);
                    dispatch({
                      type: "SIGN_IN_USER",
                      userToken: newUserAccessToken,
                    });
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
          dispatch({ type: "SIGN_OUT_MANAGEMENT" });
        });
        removeAsyncStorage("userToken").then((bool) => {
          console.log(`signed out user access: ${bool}`);
          dispatch({ type: "SIGN_OUT_USER" });
        });
      },
      signInGoogle: async () => {
        try {
          //TODO: currently using the Google-API Access Token as accesstoken. Probably not a practical solution
          const result = await authorize(config);
          const googleAccessToken = result.accessToken;
          console.log(result);

          // fetch the user Data from the Google API -> TODO: User has to be created in the Database and filled with the provided data
          fetch(
            `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${result.accessToken}`
          )
            .then((response) => response.json())
            .then((json) => {
              console.log(
                `User ${json.name} signed in using his Google Account.`
              );
              setAsyncStorage("userToken", googleAccessToken);
              dispatch({ type: "SIGN_IN_USER", userToken: googleAccessToken });
            })
            .catch((error) => {
              console.error(error);
            });
        } catch (error) {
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
    //<Provider store={store}>
    <MyContext.Provider value={authContext}>
      <StatusBar
        backgroundColor={theme.PRIMARY_BACKGROUND_COLOR}
        barStyle={theme.mode === "Light" ? "dark-content" : "light-content"}
      />
      <NavigationContainer theme={MyDarkTheme}>
        <Stack.Navigator headerMode="none">
          {/*TODO: uncomment once BanksAPI access is reenabled*/}
          {state.isLoading || fontsLoading || themeLoading ? (
            <Stack.Screen name="Splash Screen" component={SplashScreen} />
          ) : state.userToken ==
            null /*|| hasExpired(state.userToken.validTo)*/ ? ( // No token found or token has expired, user is not signed in TODO: Token is expired not working right now
            /* <Stack.Screen
            name="Sign In"
            component={SignInScreen}
            options={{
              title: '',
              headerBackTitle: 'null',
              headerBackTitleVisible: false,
              animationTypeForReplace: state.isSignout ? 'pop' : 'push' // pop animation when logging out -- shows glimpse of back button
            }}
          />*/
            <Stack.Screen
              name="LandingNavStack"
              component={LandingNavStack}
              options={{
                title: "",
                headerBackTitle: "null",
                headerBackTitleVisible: false,
              }}
            />
          ) : (
            // User is signed in */}
            <Stack.Screen name="Main Tabs" component={MyDrawer} />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </MyContext.Provider>
    //</Provider>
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
