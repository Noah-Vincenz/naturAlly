import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { SelectRecipientScreen } from 'src/scenes/finances/SelectRecipientScreen.js';
import { PaySomeoneNewScreen } from 'src/scenes/finances/PaySomeoneNewScreen.js';
import { PayScreen } from 'src/scenes/finances/PayScreen.js';
import { FONT_SIZE_STANDARD_SMALL } from 'resources/styles/typography';

const PayStack = createStackNavigator();

// Finances Screen
export const PayNavStack = () => {
    return (
      <PayStack.Navigator mode="modal" initialRouteName="Make a payment">
        <PayStack.Screen name="Make a payment" component={PayScreen} options={{
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL
          }
        }}/>
        <PayStack.Screen name="Select recipient" component={SelectRecipientScreen} options={{
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL
          }
        }}/>
        <PayStack.Screen name="Pay someone new" component={PaySomeoneNewScreen} options={{
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL
          }
        }}/>
      </PayStack.Navigator>
    );
  }