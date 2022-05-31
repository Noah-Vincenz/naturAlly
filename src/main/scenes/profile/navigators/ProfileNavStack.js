import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {CompleteProfileQueAnsScreen} from '../CompleteProfileQueAnsScreen.js';
import {ProfileScreen} from '../ProfileScreen.js';
import {EsgProfilingNavStack} from './EsgProfilingNavStack.js';
import {EsgProfilingNewNavStack} from './EsgProfilingNewNavStack.js';
import {OptimiseProfileNavStack} from './OptimiseProfileNavStack.js';
import {RiskProfilingNavStack} from './RiskProfilingNavStack.js';
import {RiskProfilingNewNavStack} from './RiskProfilingNewNavStack.js';
const ProfileStack = createStackNavigator();

// Profile Screens
export const ProfileNavStack = ({navigation}) => {
  const {t} = useTranslation();
  return (
    <ProfileStack.Navigator initialRouteName="Profile">
      <ProfileStack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{headerShown: false}}
      />

      <ProfileStack.Screen
        name="Risk Profiling"
        component={RiskProfilingNavStack}
        options={{headerShown: false}}
      />

      <ProfileStack.Screen
        name="Risk New Profiling"
        component={RiskProfilingNewNavStack}
        options={{headerShown: false}}
      />

      <ProfileStack.Screen
        name="ESG New Profiling"
        component={EsgProfilingNewNavStack}
        options={{headerShown: false}}
      />
      <ProfileStack.Screen
        name="ESG Profiling"
        component={EsgProfilingNavStack}
        options={{headerShown: false}}
      />
      <ProfileStack.Screen
        name="OptimiseProfileScreen"
        component={OptimiseProfileNavStack}
        options={{headerShown: false}}
      />
      <ProfileStack.Screen
        name="CompleteProfileQueAnsScreen"
        component={CompleteProfileQueAnsScreen}
        options={{headerShown: false}}
      />
    </ProfileStack.Navigator>
  );
};
