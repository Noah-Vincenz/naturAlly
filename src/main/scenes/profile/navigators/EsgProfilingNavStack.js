import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { ProfileScreen } from '../ProfileScreen.js';
import { RiskProfilingScreen } from '../RiskProfilingSreen.js';
import { FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from '../../../resources/styles/typography.js';
import { LeftHeaderBackOnly,MiddleHeader } from '../../../sections/Headers.js';
import { RiskProfilingOutcomeScreen } from '../RiskProfilingOutcomeScreen.js';
import { Icon } from 'react-native-elements'
import { ORANGE_RISK } from '../../../resources/styles/colours.js';
import { EsgProfilingScreen } from '../EsgProfilingSreen.js';
import { EsgProfilingOutcomeScreen } from '../EsgProfilingOutcomeScreen.js';
import { useTranslation } from "react-i18next";


const EsgProfileStack = createStackNavigator();

// Profile Screens
export const EsgProfilingNavStack = ({ navigation }) => {
  const { t } = useTranslation();
  return (
    <EsgProfileStack.Navigator mode="modal" initialRouteName="ESG Profiling" 
    screenOptions={({ route }) => ({
      headerTitleAlign: "center",
      headerTitle: () => <MiddleHeader name={t(`Header.${route.name}`)} />,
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
      <EsgProfileStack.Screen name="ESG Profiling" component={EsgProfilingScreen} />
      <EsgProfileStack.Screen name="ESG Profiling Outcome" component={EsgProfilingOutcomeScreen} options={{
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
    </EsgProfileStack.Navigator>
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