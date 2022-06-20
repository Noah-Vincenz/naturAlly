import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {EarthLoadingScreen} from '../EarthLoadingScreen';
import {EarthScreen} from '../EarthScreen';
const EarthStack = createStackNavigator();

// Earth Screens
export const ESGEarthNavStack = ({route}) => {
  const {t} = useTranslation();
  return (
    <EarthStack.Navigator
      initialRouteName="EarthLoadingScreen"
      headerMode="none">
      <EarthStack.Screen
        name="EarthLoadingScreen"
        component={EarthLoadingScreen}
      />
      <EarthStack.Screen name="EarthScreen" component={EarthScreen} />
    </EarthStack.Navigator>
  );
};
