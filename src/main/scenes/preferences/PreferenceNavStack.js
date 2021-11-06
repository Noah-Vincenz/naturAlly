import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { LeftHeader, RightHeader } from "sections/Headers.js";
import { FONT_SIZE_STANDARD_LARGE } from "../../resources/styles/typography";
import { PreferenceMainScreen } from "./PreferenceMainScreen";

const PreferenceStack = createStackNavigator();

// Home Screens
export const PreferenceNavStack = () => {
  return (
    <PreferenceStack.Navigator initialRouteName="Main">
      <PreferenceStack.Screen name="Main" component={PreferenceMainScreen} />
    </PreferenceStack.Navigator>
  );
};
