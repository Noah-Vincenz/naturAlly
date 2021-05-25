import React from 'react';
import { DocsScreen } from 'src/scenes/docs/DocsScreen.js';
import { createStackNavigator } from '@react-navigation/stack';
import { LeftHeader, RightHeader } from '../../../sections/Headers';
import { FONT_SIZE_STANDARD_LARGE } from '../../../resources/styles/typography';

const DocsStack = createStackNavigator();

// Docs Screens
export const DocsNavStack = () => {
    return (
        <DocsStack.Navigator initialRouteName="Docs">
        <DocsStack.Screen name="Docs" component={DocsScreen} options={{
            headerLeft: LeftHeader,
            headerRight: RightHeader,
            headerTitleStyle: {
                fontSize: FONT_SIZE_STANDARD_LARGE
            }
        }}/>
        </DocsStack.Navigator>
    );
  }