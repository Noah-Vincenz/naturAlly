import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { InvestmentNavStack } from './InvestmentNavStack';

const ImpactStack = createStackNavigator();

// Impact Screens
export const ImpactNavStack = () => {
  return (
    <ImpactStack.Navigator initialRouteName="Impact">
        <ImpactStack.Screen name="Impact" component={InvestmentNavStack} options={{headerShown: false}}/>
    </ImpactStack.Navigator>
  );
}