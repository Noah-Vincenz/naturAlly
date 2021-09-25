import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { FONT_SIZE_STANDARD_LARGE } from '../../../resources/styles/typography';
import { LeftHeader, RightHeader } from '../../../sections/Headers';
import { GoalsScreen } from 'src/scenes/goals/GoalsScreen.js'
import { AddCategoryScreen } from 'src/scenes/goals/AddCategoryScreen.js'

const GoalsStack = createStackNavigator();

// Goals Screens
export const GoalsNavStack = () => {
  return (
    <GoalsStack.Navigator initialRouteName="Goals">
      <GoalsStack.Screen name="Goals" component={GoalsScreen} options={{
        headerLeft: LeftHeader,
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_LARGE
        }
      }}/>
      <GoalsStack.Screen name="Add Category" component={AddCategoryScreen}/>
    </GoalsStack.Navigator>
  );
}