import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {RiskProfilingScreen} from '../RiskProfilingScreen.js';
import {RiskProfilingOutcomeScreen} from '../RiskProfilingOutcomeScreen.js';
import Icon from 'react-native-vector-icons/dist/FontAwesome';
import {ORANGE_RISK} from '../../../resources/styles/colours.js';
import {useTranslation} from 'react-i18next';

const RiskProfileStack = createStackNavigator();
const RiskProfileOutcomeStack = createStackNavigator();

// Profile Screens
export const RiskProfilingNavStack = ({navigation}) => {
  const {t} = useTranslation();
  return (
    <RiskProfileStack.Navigator
      mode="modal"
      initialRouteName="Risk Profiling"
      options={{headerShown: false}}>
      <RiskProfileStack.Screen
        name="Risk Profiling"
        component={RiskProfilingScreen}
        options={{headerShown: false}}
      />
      <RiskProfileStack.Screen
        name="Risk Profiling Outcome"
        component={RiskProfilingOutcomeScreen}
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
