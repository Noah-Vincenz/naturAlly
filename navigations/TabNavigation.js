import React from "react";
import {
  Image,
  StyleSheet,
  Platform,
} from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
  HomeStackNavigator,
  KontenStackNavigator,
  RiskStackNavigator,
  ImpactStackNavigator,
  ZieleStackNavigator,
} from "./StackNavigator";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { GREY_EXTRA_DARK_1 } from "../resources/styles/colours";


const Tab = createBottomTabNavigator();


export const BottomTabNavigation = ({ navigation }) => {
  return (
    <Tab.Navigator
      initialRouteName=""
      screenOptions={{
        tabBarStyle: {
          backgroundColor: GREY_EXTRA_DARK_1,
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
                source={require("../assets/images/home_active.png")}
                color={color}
                style={styles.ACTIVE_ICON_IMG}
              />
            ) : (
              <Image
                source={require("../assets/images/home_inactive.png")}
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
                source={require("../assets/images/konten_active.png")}
                color={color}
                style={styles.ACTIVE_ICON_IMG}
              />
            ) : (
              <Image
                source={require("../assets/images/konten_inactive.png")}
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
                source={require("../assets/images/risk_active.png")}
                color={color}
                style={styles.ACTIVE_ICON_IMG}
              />
            ) : (
              <Image
                source={require("../assets/images/risk_inactive.png")}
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
                source={require("../assets/images/impact_active.png")}
                color={color}
                style={styles.ACTIVE_ICON_IMG}
              />
            ) : (
              <Image
                source={require("../assets/images/impact_inactive.png")}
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
                source={require("../assets/images/ziele_active.png")}
                color={color}
                style={styles.ACTIVE_ICON_IMG}
              />
            ) : (
              <Image
                source={require("../assets/images/ziele_inactive.png")}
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
    width: wp('10%'),
    height: wp('10%')
  },
  ACTIVE_ICON_IMG: {
    width: wp('12%'),
    height: wp('12%')
  },
});
