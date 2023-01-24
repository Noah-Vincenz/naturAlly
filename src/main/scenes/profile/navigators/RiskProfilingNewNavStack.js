import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/dist/FontAwesome';
import { ORANGE_RISK } from '../../../resources/styles/colours.js';
import {
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_STANDARD_SMALL,
} from '../../../resources/styles/typography.js';
import { MiddleHeader } from '../../../sections/Headers.js';
import { RiskProfilingScreen } from '../RiskProfilingScreen.js';
import { RiskProfilingOutcomeScreen } from '../RiskProfilingOutcomeScreen.js';

const RiskProfileStack = createStackNavigator();
const RiskProfileOutcomeStack = createStackNavigator();

// Profile Screens
export const RiskProfilingNewNavStack = ({ navigation }) => {
  const { t } = useTranslation();
  return (
    <RiskProfileStack.Navigator
      mode="modal"
      initialRouteName="Risk New Profiling"
      screenOptions={({ route }) => ({
        headerTitleAlign: 'center',
        headerTitle: () => <MiddleHeader name={t(`Header.Risk Profiling`)} />,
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
      <RiskProfileStack.Screen
        name="Risk New Profiling"
        component={RiskProfilingScreen}
      />
      <RiskProfileStack.Screen
        name="Risk Profiling Outcome"
        component={RiskProfilingOutcomeScreen}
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
    </RiskProfileStack.Navigator>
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
