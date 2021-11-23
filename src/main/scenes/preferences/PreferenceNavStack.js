import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { LeftHeader, RightHeader } from "sections/Headers.js";
import { FONT_SIZE_STANDARD_LARGE } from "../../resources/styles/typography";
import { PreferenceMainScreen } from "./PreferenceMainScreen";
import { PreferenceDesign } from "./preferenceScreens/PreferenceDesign";
import { PreferenceAccount } from "./preferenceScreens/PreferenceAccount";
import {PreferenceSecurity} from "./preferenceScreens/PreferenceSecurity"
import {PreferenceNotification} from "./preferenceScreens/PreferenceNotification"
import {PreferencePrivacy} from "./preferenceScreens/PreferencePrivacy"
import { useTranslation } from "react-i18next";

const PreferenceStack = createStackNavigator();

// Home Screens
export const PreferenceNavStack = () => {
  const { t } = useTranslation();
  return (
    <PreferenceStack.Navigator initialRouteName="Main">
      <PreferenceStack.Screen name="Main" component={PreferenceMainScreen} options={{headerTitle: t("Preference.Names.Preference")}} />
      <PreferenceStack.Screen name="PreferenceDesign" component={PreferenceDesign} options={{headerTitle: t("Preference.Names.Design")}} />
      <PreferenceStack.Screen name="PreferenceNotification" component={PreferenceNotification} options={{headerTitle: t("Preference.Names.Notification")}} />
      <PreferenceStack.Screen name="PreferencePrivacy" component={PreferencePrivacy} options={{headerTitle: t("Preference.Names.Privacy")}} />
      <PreferenceStack.Screen name="PreferenceAccount" component={PreferenceAccount} options={{headerTitle: t("Preference.Names.Account")}} />
      <PreferenceStack.Screen name="PreferenceSecurity" component={PreferenceSecurity} options={{headerTitle: t("Preference.Names.Security")}} />
    </PreferenceStack.Navigator>
  );
};
