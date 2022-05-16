import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { FONT_SIZE_STANDARD, FONT_SIZE_STANDARD_LARGE } from '../../../resources/styles/typography';
import { LeftHeader, RightHeader } from '../../../sections/Headers';
import { PensionRecommendation } from '../pension/PensionRecommendation';
import { PropertyRecommendation } from '../property/PropertyRecommendation';
import { SafeRecommendation } from '../safe/SafeRecommendation';
import { OtherStatus } from '../status/OtherStatus';
import { SrriStatus } from '../status/SrriStatus';
import { Goals } from '../Goals';

const GoalsStack = createStackNavigator();

export const GoalsNavStack = () => {
  return (
    <GoalsStack.Navigator initialRouteName="Goals">
      <GoalsStack.Screen name="Goals" component={Goals} options={{
        headerLeft: LeftHeader,
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_LARGE
        }
      }}/>
      <GoalsStack.Screen name="Status" component={SrriStatus} options={{
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_LARGE
        }
      }}/>
      <GoalsStack.Screen name="Status (Continued)" component={OtherStatus} options={{
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD
        }
      }}/>
      <GoalsStack.Screen name="Safe" component={SafeRecommendation} options={{
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD
        }
      }}/>
      <GoalsStack.Screen name="Eigentum" component={PropertyRecommendation} options={{
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD
        }
      }}/>
      <GoalsStack.Screen name="Rente" component={PensionRecommendation} options={{
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD
        }
      }}/>
    </GoalsStack.Navigator>
  );
}