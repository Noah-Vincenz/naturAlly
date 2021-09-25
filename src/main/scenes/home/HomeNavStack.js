import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { LeftHeader, RightHeader } from 'sections/Headers.js'
import { FONT_SIZE_STANDARD_LARGE } from '../../resources/styles/typography';
import { HomeScreen } from './HomeScreen';

const HomeStack = createStackNavigator();

// Home Screens
export const HomeNavStack = () => {
  return (
    <HomeStack.Navigator initialRouteName="Home">
      <HomeStack.Screen name="Home" component={HomeScreen} options={{
        headerLeft: LeftHeader,
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_LARGE
        }
      }}/>
    </HomeStack.Navigator>
  );
}