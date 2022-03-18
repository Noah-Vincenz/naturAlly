import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { LeftHeader, RightHeader, MiddleHeader } from "sections/Headers.js";
import { FONT_SIZE_STANDARD_LARGE } from "../../resources/styles/typography";
import { HomeScreen } from "./HomeScreen";
import { useTranslation } from "react-i18next";

const HomeStack = createStackNavigator();

// Home Screens
export const HomeNavStack = ({route}) => {
  const { t } = useTranslation();
 
  return (
    <HomeStack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerLeft: LeftHeader,
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_LARGE,
        },
        headerStyle: {
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTitle: () => <MiddleHeader name={t(`${route.name}.header`)} />
      }}
    >
      <HomeStack.Screen
        name="Home"
        component={HomeScreen}
        
        
      />
    </HomeStack.Navigator>
  );
};
