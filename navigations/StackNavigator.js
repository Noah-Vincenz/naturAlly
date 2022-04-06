import React from "react";
import { Dimensions, Platform } from "react-native";
import { createStackNavigator } from "@react-navigation/stack";

import Home from "../screens/Home";
import Konten from "../screens/Konten";
import Risk from "../screens/Risk";
import Impact from "../screens/Impact";
import Ziele from "../screens/Ziele";

const WIDTH = Dimensions.get("window").width;
const HEIGHT = Dimensions.get("window").height;

const Stack = createStackNavigator();

const screenOptionStyle = {
  headerStyle: {
    backgroundColor: "#FFFFFF",
  },
  headerTintColor: "black",
  headerBackTitle: "Back",
  headerTitleStyle: {
    marginLeft: Platform.OS === "ios" ? 0 : WIDTH * 0.2,
  },
};

export const HomeStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={screenOptionStyle} initialRouteName="Home">
      <Stack.Screen
        name="Home"
        component={Home}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export const KontenStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={screenOptionStyle}
      initialRouteName="Konten"
    >
      <Stack.Screen
        name="Konten"
        component={Konten}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export const RiskStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={screenOptionStyle} initialRouteName="Risk">
      <Stack.Screen
        name="Risk"
        component={Risk}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export const ImpactStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={screenOptionStyle}
      initialRouteName="Impact"
    >
      <Stack.Screen
        name="Impact"
        component={Impact}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export const ZieleStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={screenOptionStyle} initialRouteName="Ziele">
      <Stack.Screen
        name="Ziele"
        component={Ziele}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};
