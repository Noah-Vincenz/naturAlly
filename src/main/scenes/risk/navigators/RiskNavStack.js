import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {RiskProfilingScreen} from '../../profile/RiskProfilingScreen';
import {CompleteRiskProfilingScreen} from '../CompleteRiskProfilingScreen';
import {RiskLoadingScreen} from '../RiskLoadingScreen';
import {RiskScreen} from '../RiskScreen';
const ImpactStack = createStackNavigator();
const RiskStack = createStackNavigator();

export const RiskNavStack = ({route}) => {
  const {t} = useTranslation();
  return (
    <RiskStack.Navigator
      initialRouteName="RiskLoadingScreen"
      screenOptions={{
        headerShown: false,
      }}>
      <RiskStack.Screen
        name="RiskLoadingScreen"
        component={RiskLoadingScreen}
      />
      <RiskStack.Screen name="RiskScreen" component={RiskScreen} />
      <RiskStack.Screen name="RiskProfilingScreen" component={RiskProfilingScreen} />
      <RiskStack.Screen name="CompleteRiskProfilingScreen" component={CompleteRiskProfilingScreen} />
    </RiskStack.Navigator>
  );
};
