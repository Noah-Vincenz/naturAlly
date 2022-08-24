import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import {useTranslation} from 'react-i18next';
import { ImpactProfileScreen } from '../../profile/ImpactProfileScreen';
import {ImpactLoadingScreen} from '../ImpactLoadingScreen';
import {ImpactScreen} from '../ImpactScreen';
const ImpactStack = createStackNavigator();
const RiskStack = createStackNavigator();

// Earth Screens
export const ImpactNavStack = ({route}) => {
  const {t} = useTranslation();
  return (
    <ImpactStack.Navigator
      initialRouteName="ImpactLoadingScreen"
      screenOptions={{
        headerShown: false,
      }}>
      <ImpactStack.Screen
        name="ImpactLoadingScreen"
        component={ImpactLoadingScreen}
      />
      <ImpactStack.Screen name="ImpactScreen" component={ImpactScreen} />
      <ImpactStack.Screen name="ImpactProfileScreen" component={ImpactProfileScreen} />
    </ImpactStack.Navigator>
  );
};
