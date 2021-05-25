import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { DirectDebitsScreen } from 'src/scenes/finances/DirectDebitsScreen.js';
import { AccountInformationScreen } from 'src/scenes/finances/AccountInformationScreen.js';
import { StandingOrdersScreen } from 'src/scenes/finances/StandingOrdersScreen.js';
import { FONT_SIZE_STANDARD_SMALL } from 'resources/styles/typography';
import { TransactionsNavStack } from './TransactionsNavStack';

const AccountInformationStack = createStackNavigator();

// Finances Screen
export const AccountInformationNavStack = () => {
  return (
    <AccountInformationStack.Navigator initialRouteName="Account Information">
      <AccountInformationStack.Screen name="Account Information" component={AccountInformationScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        }
      }}/>
      <AccountInformationStack.Screen name="Transactions" component={TransactionsNavStack} options={{ headerShown: false }}/>
      <AccountInformationStack.Screen name="Direct Debits" component={DirectDebitsScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        }
      }}/>
      <AccountInformationStack.Screen name="Standing Orders" component={StandingOrdersScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        }
      }}/>
    </AccountInformationStack.Navigator>
  );
}