import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { PreferenceSecurity } from "./PreferenceSecurity";
import { PreferenceSecurityPassword } from "./PreferenceSecurityPassword";

import { useTranslation } from "react-i18next";

const PreferenceStack = createStackNavigator();


export const PreferenceSecurityNavStack = () => {
  const { t } = useTranslation();
  return (
    <PreferenceStack.Navigator initialRouteName="PreferenceSecurity">
      <PreferenceStack.Screen name="PreferenceSecurity" component={PreferenceSecurity} options={{headerTitle: t("Preference.Names.Security"), headerShown: false}} />
      <PreferenceStack.Screen name="PreferenceSecurityPassword" component={PreferenceSecurityPassword} options={{headerTitle: t("Preference.Names.Security"), headerShown: false}} />
    </PreferenceStack.Navigator>
  );
};
