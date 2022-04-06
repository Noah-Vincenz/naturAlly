import React, { useEffect } from "react";
import {
  Dimensions,
  Image,
  StyleSheet,
  Platform,
  TouchableOpacity,
} from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import {
  HomeStackNavigator,
  KontenStackNavigator,
  RiskStackNavigator,
  ImpactStackNavigator,
  ZieleStackNavigator,
} from "./StackNavigator";

const Tab = createBottomTabNavigator();
const WIDTH = Dimensions.get("window").width;
const HEIGHT = Dimensions.get("window").height;

export const BottomTabNavigation = ({ navigation }) => {
  return (
    <Tab.Navigator
      initialRouteName=""
      screenOptions={{
        tabBarStyle: {
          backgroundColor: "#474747",
          height: Platform.OS === "ios" ? 90 : 80,
        },
      }}
    >
      <Tab.Screen
        name="HomeTabScreen"
        options={{
          headerShown: false,
          tabBarLabel: () => {
            return null;
          },
          tabBarIcon: ({ color, focused }) =>
            focused ? (
              <Image
                source={require("../assets/images/HomeActive.png")}
                color={color}
                style={styles.ACTIVE_ICON_IMG}
              />
            ) : (
              <Image
                source={require("../assets/images/HomeInactive.png")}
                color={color}
                style={styles.ICON_IMG}
              />
            ),
        }}
        component={HomeStackNavigator}
      />

      <Tab.Screen
        name="KontenTabScreen"
        options={{
          headerShown: false,
          tabBarLabel: () => {
            return null;
          },
          tabBarIcon: ({ color, focused }) =>
            focused ? (
              <Image
                source={require("../assets/images/KontenActive.png")}
                color={color}
                style={styles.ACTIVE_ICON_IMG}
              />
            ) : (
              <Image
                source={require("../assets/images/KontenInactive.png")}
                color={color}
                style={styles.ICON_IMG}
              />
            ),
        }}
        component={KontenStackNavigator}
      />

      <Tab.Screen
        name="RiskTabScreen"
        options={{
          headerShown: false,
          tabBarLabel: () => {
            return null;
          },
          tabBarIcon: ({ color, focused }) =>
            focused ? (
              <Image
                source={require("../assets/images/RiskActive.png")}
                color={color}
                style={styles.ACTIVE_ICON_IMG}
              />
            ) : (
              <Image
                source={require("../assets/images/RiskInactive.png")}
                color={color}
                style={styles.ICON_IMG}
              />
            ),
        }}
        component={RiskStackNavigator}
      />

      <Tab.Screen
        name="ImpactTabScreen"
        options={{
          headerShown: false,
          tabBarLabel: () => {
            return null;
          },
          tabBarIcon: ({ color, focused }) =>
            focused ? (
              <Image
                source={require("../assets/images/ImpactActive.png")}
                color={color}
                style={styles.ACTIVE_ICON_IMG}
              />
            ) : (
              <Image
                source={require("../assets/images/ImpactInactive.png")}
                color={color}
                style={styles.ICON_IMG}
              />
            ),
        }}
        component={ImpactStackNavigator}
      />

      <Tab.Screen
        name="ZieleTabScreen"
        options={{
          headerShown: false,
          tabBarLabel: () => {
            return null;
          },
          tabBarIcon: ({ color, focused }) =>
            focused ? (
              <Image
                source={require("../assets/images/ZieleActive.png")}
                color={color}
                style={styles.ACTIVE_ICON_IMG}
              />
            ) : (
              <Image
                source={require("../assets/images/ZieleInactive.png")}
                color={color}
                style={styles.ICON_IMG}
              />
            ),
        }}
        component={ZieleStackNavigator}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  ICON_IMG: {
    width: 35,
    height: 35,
  },
  ACTIVE_ICON_IMG: {
    width: 46,
    height: 46,
  },
});
