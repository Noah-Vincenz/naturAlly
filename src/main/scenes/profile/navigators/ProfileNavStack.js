import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {CompleteProfileQueAnsScreen} from '../CompleteProfileQueAnsScreen.js';
import {ProfileScreen} from '../ProfileScreen.js';
import {OptimiseProfileNavStack} from './OptimiseProfileNavStack.js';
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
