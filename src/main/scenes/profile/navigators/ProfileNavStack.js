import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { ProfileScreen } from "../ProfileScreen.js";
import { RiskProfilingScreen } from "../RiskProfilingSreen.js";
import {
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_STANDARD_SMALL,
} from "../../../resources/styles/typography.js";
import { LeftHeaderBackOnly, MiddleHeader } from "../../../sections/Headers.js";
import { EsgProfilingNavStack } from "./EsgProfilingNavStack.js";
import { RiskProfilingNavStack } from "./RiskProfilingNavStack.js";
import { useTranslation } from "react-i18next";
const ProfileStack = createStackNavigator();

// Profile Screens
export const ProfileNavStack = () => {
  const { t } = useTranslation();
  return (
    <ProfileStack.Navigator initialRouteName="Profile" >
      <ProfileStack.Screen
        name="Profile"
        component={ProfileScreen}
        options={({ route }) => ({
          headerTitleAlign: "center",
          headerTitle: () => <MiddleHeader name={t(`${route.name}.header`)} />,
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL,
          },
          headerLeft: LeftHeaderBackOnly,
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_LARGE,
          },
        })}
      />
      <ProfileStack.Screen
        name="Risk Profiling"
        component={RiskProfilingNavStack}
        options={{ headerShown: false }}
      />
      <ProfileStack.Screen
        name="ESG Profiling"
        component={EsgProfilingNavStack}
        options={{ headerShown: false }}
      />
    </ProfileStack.Navigator>
  );
};
