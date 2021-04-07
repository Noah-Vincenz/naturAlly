import React, { useEffect, useState, useMemo, useReducer } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SignInScreen } from 'src/scenes/SignInScreen.js';
import { SplashScreen } from 'src/scenes/SplashScreen.js';
import { StyleSheet, View, Alert } from 'react-native';
import { State } from 'react-native-gesture-handler';
import { MyContext } from 'src/util/Context';
import { BanksApiUtils } from 'src/util/BanksApiUtils.js';
import { joinPath, base_url, login } from 'src/util/BanksApiUtils';
import { reducer, initialState } from 'src/reducer.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAsyncStorage, setAsyncStorage } from 'src/util/StorageHelper.js'
import { removeAsyncStorage } from 'src/util/StorageHelper';
import { Screens } from 'src/scenes/Screens.js';
import { ScreensTabNavigator } from './src/main/scenes/Screens';
import { setCustomTextInput, setCustomText } from 'react-native-global-props';
import * as Font from 'expo-font';
import { FONT_SIZE_STANDARD, FONT_WEIGHT_REGULAR } from './src/main/resources/styles/typography';
import { getManagementAccessToken, getUserAccessToken } from './src/main/util/BanksApiUtils';

const Stack = createStackNavigator();

export default App = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const consumerKey = process.env['CONSUMER_KEY'];
  const [fontsLoading, setFontsLoading] = useState(true);

  useEffect(() => {
    const loadFonts = async () => {
      Font.loadAsync({ Netto: require('./assets/fonts/nettoPro.ttf')} )
      .then(() => {
        const customTextProps = {
          style: {
            fontFamily: 'Netto',
            fontSize: FONT_SIZE_STANDARD,
            fontWeight: FONT_WEIGHT_REGULAR
          }
        };
        setCustomText(customTextProps);
        setCustomTextInput(customTextProps);
        setFontsLoading(false);
      });
    }
    loadFonts();
    // Fetch the token from storage then navigate to our appropriate place
    // the loading screen will be unmounted and thrown away
    const bootstrapAsync = async () => {
      getAsyncStorage('managementToken')
      .then((managementToken) => { 
        console.log(`management token to restore: ${managementToken}`); 
        if (managementToken != null) {
          dispatch({ type: 'RESTORE_MANAGEMENTTOKEN', managementToken: managementToken }); 
          getAsyncStorage('userToken')
          .then((userToken) => { 
            if (userToken != null) {
              console.log(`user token to restore: ${userToken}`); 
              dispatch({ type: 'RESTORE_USERTOKEN', userToken: userToken }); 
            }
          });
        }
      });
    };
    bootstrapAsync();
  }, []);

  const authContext = useMemo(() => ({
      signIn: async data => {        
        console.log(`Login credentials submitted: ${data.username}, ${data.password}`)
        // send username and password to server and get token
        // persist token using `AsyncStorage`

        getManagementAccessToken(consumerKey)
        .then((managementAccess) => {
          console.log(managementAccess.access_token);
          console.log(managementAccess.tenant);
          dispatch({ type: 'SIGN_IN_MANAGEMENT', managementToken: managementAccess }); 
          getUserAccessToken(consumerKey, data.username, data.password)
          .then((userAccess) => {
            if (userAccess == undefined) {
              Alert.alert(
                "Authentication Error",
                "User could not be logged in.\nPlease ensure username and password are correct or sign up.",
                [{ text: "OK" }],
                { cancelable: false }
              );
            } else {
              console.log(userAccess.access_token);
              console.log(userAccess.tenant);
              dispatch({ type: 'SIGN_IN_USER', userToken: userAccess }); 
            }
          });
        })
        /*
        login(data.username, data.password, consumerKey)
        .then((json) => { 
          if (json.token == null || json.token == undefined || json.token == '') {
            Alert.alert(
              "Authentication Error",
              "User could not be logged in.\nPlease ensure username and password are correct.",
              [{ text: "OK" }],
              { cancelable: false }
            );
          } else {
            setToken(json.token); 
            setAsyncStorage('obpToken', json.token)
            dispatch({ type: 'SIGN_IN', obpToken: json.token }); 
          }
        })
        */
        .catch((error) => console.error(error))
      },
      signOut: () => {
        removeAsyncStorage('managementToken')
        .then((bool) => { console.log(`signed out: ${bool}`); dispatch({ type: 'SIGN_OUT' }) })
      }, 
      signUp: async data => {
        console.log(`Signup credentials submitted: ${data.username}, ${data.password}`)
        // send username and password to server and get token
        // persist token using `AsyncStorage`
        getManagementAccessToken(consumerKey)
        .then((managementAccess) => {
          console.log(managementAccess.access_token);
          console.log(managementAccess.tenant);
          dispatch({ type: 'SIGN_IN_MANAGEMENT', managementToken: managementAccess }); 
          getUserAccessToken(consumerKey)
          .then((userAccess) => {
            console.log(userAccess.access_token);
            console.log(userAccess.tenant);
            dispatch({ type: 'SIGN_IN_USER', userToken: userAccess }); 
          })
        })
      },
    }),
    []
  );

  return (
    <MyContext.Provider value={authContext}>
      <NavigationContainer>
        <Stack.Navigator headerMode="none">
          {state.isLoading || fontsLoading ? (
            <Stack.Screen 
              name="Splash Screen" 
              component={SplashScreen} 
              />
          ) : state.managementToken == null || state.userToken == null ? ( // No token found, user is not signed in
            <Stack.Screen
              name="Sign In"
              component={SignInScreen}
              options={{
                title: '',
                headerBackTitle: 'null',
                headerBackTitleVisible: false,
                animationTypeForReplace: state.isSignout ? 'pop' : 'push' // pop animation when logging out -- shows glimpse of back button
              }}
            />
          ) : (
            <Stack.Screen name="Main Tabs" component={ScreensTabNavigator}/> // User is signed in
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </MyContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

