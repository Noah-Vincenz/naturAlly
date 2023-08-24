import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/dist/FontAwesome';
import {ORANGE_RISK} from '../../../resources/styles/colours.js';
import {ImpactProfilingScreen} from '../../impact/ImpactProfilingScreen.js';
import {EsgProfilingOutcomeScreen} from '../EsgProfilingOutcomeScreen.js';

const EsgProfileStack = createStackNavigator();

// Profile Screens
export const EsgProfilingNewNavStack = ({navigation}) => {
  const {t} = useTranslation();
  return (
    <EsgProfileStack.Navigator
      mode="modal"
      initialRouteName="ESG New Profiling"
      options={{headerShown: false}}>
      <EsgProfileStack.Screen
        name="ESG New Profiling"
        component={ImpactProfilingScreen}
        options={{headerShown: false}}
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
