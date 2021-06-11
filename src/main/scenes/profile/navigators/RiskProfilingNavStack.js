import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { ProfileScreen } from '../ProfileScreen.js';
import { RiskProfilingScreen } from '../RiskProfilingSreen.js';
import { FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from '../../../resources/styles/typography.js';
import { LeftHeaderBackOnly } from '../../../sections/Headers.js';
import { RiskProfilingOutcomeScreen } from '../RiskProfilingOutcomeScreen.js';
import { Icon } from 'react-native-elements'
import { ORANGE_RISK } from '../../../resources/styles/colours.js';

const RiskProfileStack = createStackNavigator();

// Profile Screens
export const RiskProfilingNavStack = ({ navigation }) => {
  return (
    <RiskProfileStack.Navigator mode="modal" initialRouteName="RiskProfilingScreen">
      <RiskProfileStack.Screen name="Risk Profiling" component={RiskProfilingScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        },
        headerLeft: LeftHeaderBackOnly,
        headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_LARGE
        }
      }}/>
      <RiskProfileStack.Screen name="Risk Profiling Outcome" component={RiskProfilingOutcomeScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        },
        headerLeft: () => (
          <TouchableOpacity style={styles.backButton} onPress={() => {
            navigation.navigate('Profile', {
              screen: 'Profile' // this needs to be specifically stated to allow passing of params into nested navigator
            });
          }}>
            <Icon name="close" 
              style={styles.closeIcon} 
              color={ORANGE_RISK}
              size={35}
            />
          </TouchableOpacity>
        ),
      }}/>
    </RiskProfileStack.Navigator>
  );
}

const styles = StyleSheet.create({
  backButton: {
    height: '100%',
    justifyContent: 'center',
    backgroundColor: 'transparent'
  },
  closeIcon: {
    paddingLeft: '15%',
  }
})