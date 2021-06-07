import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { TransactionsNavStack } from './TransactionsNavStack';
import { CardInformationScreen } from '../CardInformationScreen';
import { FONT_SIZE_STANDARD_SMALL } from '../../../resources/styles/typography';

const CardInformationStack = createStackNavigator();

// Impact Screens
export const CardInformationNavStack = () => {
  return (
    <CardInformationStack.Navigator initialRouteName="Card Information">
      <CardInformationStack.Screen name="Card Information" component={CardInformationScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        }
      }}/>
      <CardInformationStack.Screen name="Transactions" component={TransactionsNavStack} options={{ headerShown: false }}/>
    </CardInformationStack.Navigator>
  );
}