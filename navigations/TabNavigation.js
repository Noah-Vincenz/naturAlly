import React from "react";
import { Image, StyleSheet, Platform, Text, View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
  HomeStackNavigator,
  KontenStackNavigator,
  RiskStackNavigator,
  ImpactStackNavigator,
  ZieleStackNavigator,
} from "./StackNavigator";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  GREY_EXTRA_DARK_1,
  PRIMARY_ORANGE_DARK,
  GREY_DARK,
  PINK,
  YELLOW,
  BLUE_MEDIUM,
  GREEN_MEDIUM
} from "../resources/styles/colours";
import {
  FONT_SIZE_SMALL,
} from "../resources/styles/typography";
import { FONT_FAMILY_NETTO_PRO } from "../resources/styles/fontFamily";

const Tab = createBottomTabNavigator();

export const BottomTabNavigation = ({ navigation }) => {
  return (
    <Tab.Navigator
      initialRouteName=""
      screenOptions={{
        tabBarStyle: {
          backgroundColor: GREY_EXTRA_DARK_1,
          height: Platform.OS === "ios" ? hp("15%") : hp("10%"),
        },
      }}
    >
      <Tab.Screen
        name="HomeTabScreen"
        options={{
          headerShown: false,
          tabBarLabel: ({ focused }) => {
            return (
              <View>
                <Text
                  style={[
                    styles.labelText,
                    [
                      focused
                        ? { color: PRIMARY_ORANGE_DARK }
                        : { color: GREY_DARK },
                    ],
                  ]}
                >
                  Home
                </Text>
                <Text
                  style={[
                    styles.labelTextDot,
                    [
                      focused
                        ? { color: PRIMARY_ORANGE_DARK }
                        : { color: GREY_EXTRA_DARK_1 },
                    ],
                  ]}
                >
                  .
                </Text>
              </View>
            );
          },
          tabBarIcon: ({ color, focused }) =>
            focused ? (
              <Image
                source={require("../assets/images/home_active.png")}
                color={color}
                style={styles.ICON_IMG}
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
          tabBarLabel: ({ focused }) => {
            return (
              <View>
                <Text
                  style={[
                    styles.labelText,
                    [
                      focused
                        ? { color: GREEN_MEDIUM }
                        : { color: GREY_DARK },
                    ],
                  ]}
                >
                  Konten
                </Text>
                <Text
                  style={[
                    styles.labelTextDot,
                    [
                      focused
                        ? { color: GREEN_MEDIUM }
                        : { color: GREY_EXTRA_DARK_1 },
                    ],
                  ]}
                >
                  .
                </Text>
              </View>
            );
          },
          tabBarIcon: ({ color, focused }) =>
            focused ? (
              <Image
                source={require("../assets/images/konten_active.png")}
                color={color}
                style={styles.ICON_IMG}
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
          tabBarLabel: ({ focused }) => {
            return (
              <View>
                <Text
                  style={[
                    styles.labelText,
                    [
                      focused
                        ? { color: YELLOW }
                        : { color: GREY_DARK },
                    ],
                  ]}
                >
                  Risk
                </Text>
                <Text
                  style={[
                    styles.labelTextDot,
                    [
                      focused
                        ? { color: YELLOW }
                        : { color: GREY_EXTRA_DARK_1 },
                    ],
                  ]}
                >
                  .
                </Text>
              </View>
            );
          },
          tabBarIcon: ({ color, focused }) =>
            focused ? (
              <Image
                source={require("../assets/images/risk_active.png")}
                color={color}
                style={styles.ICON_IMG}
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
          tabBarLabel: ({ focused }) => {
            return (
              <View>
                <Text
                  style={[
                    styles.labelText,
                    [
                      focused
                        ? { color: BLUE_MEDIUM }
                        : { color: GREY_DARK },
                    ],
                  ]}
                >
                  Impact
                </Text>
                <Text
                  style={[
                    styles.labelTextDot,
                    [
                      focused
                        ? { color: BLUE_MEDIUM }
                        : { color: GREY_EXTRA_DARK_1 },
                    ],
                  ]}
                >
                  .
                </Text>
              </View>
            );
          },
          tabBarIcon: ({ color, focused }) =>
            focused ? (
              <Image
                source={require("../assets/images/impact_active.png")}
                color={color}
                style={styles.ICON_IMG}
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
          tabBarLabel: ({ focused }) => {
            return (
              <View>
                <Text
                  style={[
                    styles.labelText,
                    [
                      focused
                        ? { color: PINK }
                        : { color: GREY_DARK },
                    ],
                  ]}
                >
                  Ziele
                </Text>
                <Text
                  style={[
                    styles.labelTextDot,
                    [
                      focused
                        ? { color: PINK }
                        : { color: GREY_EXTRA_DARK_1 },
                    ],
                  ]}
                >
                  .
                </Text>
              </View>
            );
          },
          tabBarIcon: ({ color, focused }) =>
            focused ? (
              <Image
                source={require("../assets/images/ziele_active.png")}
                color={color}
                style={styles.ICON_IMG}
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
    width: wp("10%"),
    height: wp("10%"),
  },
  labelText: {
    position: "relative",
    top: -hp("0.8%"),
    fontFamily:FONT_FAMILY_NETTO_PRO
  },
  labelTextDot: {
    textAlign: "center",
    fontSize: FONT_SIZE_SMALL,
    fontWeight:'bold'
  },
});
