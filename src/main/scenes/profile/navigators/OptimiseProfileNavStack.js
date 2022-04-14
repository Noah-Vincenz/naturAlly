import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {Icon} from 'react-native-elements';
import {ORANGE_RISK} from '../../../resources/styles/colours.js';
import {
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_STANDARD_SMALL,
} from '../../../resources/styles/typography.js';
import {LeftHeaderBackOnly, MiddleHeader} from '../../../sections/Headers.js';
import {CompleteProfileQueAnsScreen} from '../CompleteProfileQueAnsScreen.js';
import {OptimiseProfileScreen} from '../OptimiseProfileScreen.js';

const EsgProfileStack = createStackNavigator();

// Profile Screens
export const OptimiseProfileNavStack = ({navigation}) => {
  const {t} = useTranslation();
  return (
    <EsgProfileStack.Navigator
      mode="modal"
      initialRouteName="Profile"
      screenOptions={({route}) => ({
        headerTitleAlign: 'center',
        headerTitle: () => <MiddleHeader name={'naturAlly'} />,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL,
        },
        headerLeft: LeftHeaderBackOnly,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_LARGE,
        },
        headerStyle: {
          elevation: 0,
          shadowOpacity: 0,
        },
      })}>
      <EsgProfileStack.Screen
        name="OptimiseProfileScreen"
        component={OptimiseProfileScreen}
        options={{
          headerLeft: () => (
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => {
                navigation.navigate('Profile', {
                  screen: 'Profile', // this needs to be specifically stated to allow passing of params into nested navigator
                });
              }}>
              <Icon
                name="keyboard-arrow-left"
                style={styles.closeIcon}
                color={ORANGE_RISK}
                size={35}
              />
            </TouchableOpacity>
          ),
        }}
      />
      <EsgProfileStack.Screen
        name="CompleteProfileQueAnsScreen"
        component={CompleteProfileQueAnsScreen}
        options={{
          headerLeft: () => (
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => {
                navigation.navigate('OptimiseProfileScreen', {
                  screen: 'OptimiseProfileScreen', // this needs to be specifically stated to allow passing of params into nested navigator
                });
              }}>
              <Icon
                name="keyboard-arrow-left"
                style={styles.closeIcon}
                color={ORANGE_RISK}
                size={35}
              />
            </TouchableOpacity>
          ),
        }}
      />
    </EsgProfileStack.Navigator>
  );
};

const styles = StyleSheet.create({
  backButton: {
    height: '100%',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  closeIcon: {
    paddingLeft: '15%',
  },
});
