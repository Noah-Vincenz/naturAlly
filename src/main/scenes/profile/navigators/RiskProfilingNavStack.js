import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { StyleSheet, TouchableOpacity } from "react-native";
import { ProfileScreen } from "../ProfileScreen.js";
import { RiskProfilingScreen } from "../RiskProfilingSreen.js";
import {
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_STANDARD_SMALL,
} from "../../../resources/styles/typography.js";
import { LeftHeaderBackOnly, MiddleHeader } from "../../../sections/Headers.js";
import { RiskProfilingOutcomeScreen } from "../RiskProfilingOutcomeScreen.js";
import { Icon } from "react-native-elements";
import { ORANGE_RISK } from "../../../resources/styles/colours.js";
import { useTranslation } from "react-i18next";

const RiskProfileStack = createStackNavigator();
const RiskProfileOutcomeStack = createStackNavigator();

// Profile Screens
export const RiskProfilingNavStack = ({ navigation }) => {
  const { t } = useTranslation();
  return (
    <RiskProfileStack.Navigator
      mode="modal"
      initialRouteName="Risk Profiling"
      screenOptions={({ route }) => ({
        headerTitleAlign: "center",
        headerTitle: () => <MiddleHeader name={t(`Header.${route.name}`)} />,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL,
        },
        headerLeft: LeftHeaderBackOnly,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_LARGE,
        },
        headerStyle: {
          elevation: 0,
          shadowOpacity: 0,
        },
      })}
    >
      <RiskProfileStack.Screen
        name="Risk Profiling"
        component={RiskProfilingScreen}
      />
      <RiskProfileStack.Screen
        name="Risk Profiling Outcome"
        component={RiskProfilingOutcomeScreen}
        options={{
          headerLeft: () => (
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => {
                navigation.navigate("Profile", {
                  screen: "Profile", // this needs to be specifically stated to allow passing of params into nested navigator
                });
              }}
            >
              <Icon
                name="close"
                style={styles.closeIcon}
                color={ORANGE_RISK}
                size={35}
              />
            </TouchableOpacity>
          ),
        }}
      />
    </RiskProfileStack.Navigator>
  );
};

const styles = StyleSheet.create({
  backButton: {
    height: "100%",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  closeIcon: {
    paddingLeft: "15%",
  },
});
