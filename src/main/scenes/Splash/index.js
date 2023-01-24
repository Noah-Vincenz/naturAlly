import React, { useState, useEffect, useReducer } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  SafeAreaView,
  Text,
  Image,
  View,
  ImageBackground,
  StyleSheet,
} from 'react-native';
import { getStyles } from './style';
// import { reducer, initialState } from "../../reducer";
import { getAsyncStorage, setAsyncStorage } from '../../util/StorageHelper';
import { restoreUsertoken } from '../../state/auth/action-creator';

export const Splash = ({ navigation }) => {
  // const [state, dispatch] = useReducer(reducer, initialState);
  const dispatch = useDispatch();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);

  useEffect(() => {
    const bootstrapAsync = async () => {
      getAsyncStorage('User_data').then(userTokenFromStorage => {
        if (userTokenFromStorage != null && userTokenFromStorage != undefined) {
          dispatch(restoreUsertoken(userTokenFromStorage));
          setTimeout(() => {
            if (userTokenFromStorage.profileCompleted == false) {
              navigation.navigate('RootNavigator', { screen: 'LandingNavStack' });
            } else {
              navigation.navigate('RootNavigator', { screen: 'Main Tabs' });
            }
          }, 4000);
        } else {
          setTimeout(() => {
            navigation.navigate('RootNavigator', { screen: 'LandingNavStack' });
          }, 4000);
        }
      });
    };
    bootstrapAsync();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} testID="@SplashScreen">
      <ImageBackground
        testID='@ImageBG'
        source={require('resources/img/splash-background.png')}
        resizeMode="cover"
        style={{ flex: 1 }}>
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
