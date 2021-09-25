import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { PortfolioNavStack } from './PortfolioNavStack';
import { DepotInformationScreen } from '../DepotInformationScreen';
import { FONT_SIZE_STANDARD_SMALL } from '../../../resources/styles/typography';

const DepotInformationStack = createStackNavigator();

// Impact Screens
export const DepotInformationNavStack = () => {
  return (
    <DepotInformationStack.Navigator initialRouteName="Depot Information">
      <DepotInformationStack.Screen name="Depot Information" component={DepotInformationScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        }
      }}/>
      <DepotInformationStack.Screen name="Portfolio" component={PortfolioNavStack} options={{ headerShown: false }}/>
    </DepotInformationStack.Navigator>
  );
}