import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { ChooseAccountScreen } from 'src/scenes/finances/ChooseAccountScreen.js';
import { TransferScreen } from 'src/scenes/finances/TransferScreen.js';
import { FONT_SIZE_STANDARD_SMALL } from '../../../resources/styles/typography';

const TransferStack = createStackNavigator();

// Finances Screen
export const TransferNavStack = () => {
  return (
    <TransferStack.Navigator mode="modal" initialRouteName="Transfer between accounts">
      <TransferStack.Screen name="Transfer between accounts" component={TransferScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        }
      }}/>
      <TransferStack.Screen name="Choose account" component={ChooseAccountScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        }
      }}/>
    </TransferStack.Navigator>
  );
}