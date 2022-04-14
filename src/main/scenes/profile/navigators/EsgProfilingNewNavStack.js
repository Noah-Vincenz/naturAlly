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
import {MiddleHeader} from '../../../sections/Headers.js';
import {EsgProfilingNewScreen} from '../EsgProfilingNewSreen.js';
import {EsgProfilingOutcomeScreen} from '../EsgProfilingOutcomeScreen.js';

const EsgProfileStack = createStackNavigator();

// Profile Screens
export const EsgProfilingNewNavStack = ({navigation}) => {
  const {t} = useTranslation();
  return (
    <EsgProfileStack.Navigator
      mode="modal"
      initialRouteName="ESG New Profiling"
      screenOptions={({route}) => ({
        headerTitleAlign: 'center',
        headerTitle: () => <MiddleHeader name={t(`Header.ESG Profiling`)} />,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL,
        },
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
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_LARGE,
        },
        headerStyle: {
          elevation: 0,
          shadowOpacity: 0,
        },
      })}>
      <EsgProfileStack.Screen
        name="ESG New Profiling"
        component={EsgProfilingNewScreen}
      />
      <EsgProfileStack.Screen
        name="ESG Profiling Outcome"
        component={EsgProfilingOutcomeScreen}
        options={{
          headerLeft: () => (
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => {
                navigation.replace('Profile', {
                  screen: 'Profile', // this needs to be specifically stated to allow passing of params into nested navigator
                });
              }}>
              <Icon
                name="close"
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
