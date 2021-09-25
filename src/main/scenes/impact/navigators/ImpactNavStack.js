import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { ImpactScreen } from '../ImpactScreen';
import { LeftHeader, RightHeader } from '../../../sections/Headers';
import { FONT_SIZE_STANDARD_LARGE } from '../../../resources/styles/typography';

const ImpactStack = createStackNavigator();

// Impact Screens
export const ImpactNavStack = () => {
  return (
    <ImpactStack.Navigator initialRouteName="Impact">
      <ImpactStack.Screen name="Impact" component={ImpactScreen} options={{
          headerLeft: LeftHeader,
          headerRight: RightHeader,
          headerTitleStyle: {
              fontSize: FONT_SIZE_STANDARD_LARGE
          }
      }}/>
    </ImpactStack.Navigator>
  );
}