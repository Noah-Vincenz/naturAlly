import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { LeftHeader, RightHeader } from "sections/Headers.js";
import { FONT_SIZE_STANDARD_LARGE } from "../../resources/styles/typography";
import { PreferenceMainScreen } from "./PreferenceMainScreen";
import { PreferenceDesignTest } from "./preferenceScreens/PreferenceDesignTest";
import { PreferenceAccountTest } from "./preferenceScreens/PreferenceAccountTest";
import { PreferenceSecurityTestNavStack } from "./preferenceScreens/Security/PreferenceSecurityTestNavStack";
import { PreferenceNotificationTest } from "./preferenceScreens/PreferenceNotificationTest";
import { PreferencePrivacyTest } from "./preferenceScreens/PreferencePrivacyTest";
import { useTranslation } from "react-i18next";
import { LeftHeaderPop } from "../../sections/Headers";
import { MiddleHeader, BackHeader } from "../../sections/Headers";
import { Button } from "react-native";

const PreferenceStack = createStackNavigator();

/*
Preference scenes are not final -> mostly just demo -> Perference strukture will be planed out later
*/
// Home Screens
export const PreferenceNavStack = () => {
  const { t } = useTranslation();
  return (
    <PreferenceStack.Navigator
      initialRouteName="Main"
      screenOptions={({ route }) => ({
        headerTitleAlign: "center",

        headerTitle: () => <MiddleHeader name={t(`Header.${route.name}`)} />,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_LARGE,
        },
        headerStyle: {
          elevation: 0,
          shadowOpacity: 0,
        },
      })}
    >
      <PreferenceStack.Screen
        name="PreferenceMain"
        component={PreferenceMainScreen}
      />
      <PreferenceStack.Screen
        name="PreferenceDesignTest"
        component={PreferenceDesignTest}
      />
      <PreferenceStack.Screen
        name="PreferenceNotificationTest"
        component={PreferenceNotificationTest}
      />
      <PreferenceStack.Screen
        name="PreferencePrivacyTest"
        component={PreferencePrivacyTest}
      />
      <PreferenceStack.Screen
        name="PreferenceProfile"
        component={PreferenceAccountTest}
      />
      <PreferenceStack.Screen
        name="PreferenceSecurityTestNavStack"
        component={PreferenceSecurityTestNavStack}
      />
    </PreferenceStack.Navigator>
  );
};
