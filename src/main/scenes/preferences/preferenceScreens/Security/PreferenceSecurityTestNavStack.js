import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { PreferenceSecurityTest } from "./PreferenceSecurityTest";
import { PreferenceSecurityPasswordTest } from "./PreferenceSecurityPasswordTest";

import { useTranslation } from "react-i18next";

/*
Preference scenes are not final -> mostly just demo -> Perference strukture will be planed out later
*/
const PreferenceStack = createStackNavigator();

export const PreferenceSecurityTestNavStack = () => {
  const { t } = useTranslation();
  return (
    <PreferenceStack.Navigator initialRouteName="PreferenceSecurityTest">
      <PreferenceStack.Screen
        name="PreferenceSecurityTest"
        component={PreferenceSecurityTest}
        options={{
          headerTitle: t("Preference.Names.Security"),
          headerShown: false,
        }}
      />
      <PreferenceStack.Screen
        name="PreferenceSecurityPasswordTest"
        component={PreferenceSecurityPasswordTest}
        options={{
          headerTitle: t("Preference.Names.Security"),
          headerShown: false,
        }}
      />
    </PreferenceStack.Navigator>
  );
};
