import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import {useTranslation} from 'react-i18next';
import { EsgProfileScreen } from '../../profile/EsgProfileScreen';
import {EarthLoadingScreen} from '../EarthLoadingScreen';
import {EarthScreen} from '../EarthScreen';
const EarthStack = createStackNavigator();

// Earth Screens
export const ESGEarthNavStack = ({route}) => {
  const {t} = useTranslation();
  return (
    <EarthStack.Navigator
      initialRouteName="EarthLoadingScreen"
      screenOptions={{
        headerShown: false,
      }}>
      <EarthStack.Screen
        name="EarthLoadingScreen"
        component={EarthLoadingScreen}
      />
      <EarthStack.Screen name="EarthScreen" component={EarthScreen} />
      <EarthStack.Screen name="EsgProfileScreen" component={EsgProfileScreen} />
    </EarthStack.Navigator>
  );
};
