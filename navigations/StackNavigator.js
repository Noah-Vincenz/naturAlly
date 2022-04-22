import React from "react";
import { Dimensions, Platform } from "react-native";
import { createStackNavigator } from "@react-navigation/stack";

import Home from "../screens/Home";

import Konten from "../screens/Konten";

import VenusProfile from "../screens/Venus/VenusProfile";
import CompleteRiskProfile from "../screens/Venus/CompleteRiskProfile";
import RiskSRRI from '../screens/Venus/RiskSRRI';
import QuestAns from "../screens/Venus/QuestAns";

import Impact from "../screens/Impact";

import Goals from "../screens/Mars/Goals";
import SummaryGoals from "../screens/Mars/SummaryGoals"

import { BLACK, WHITE_DARK } from "../resources/styles/colours";

const WIDTH = Dimensions.get("window").width;

const Stack = createStackNavigator();

const screenOptionStyle = {
  headerStyle: {
    backgroundColor: WHITE_DARK,
  },
  headerTintColor: BLACK,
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
        name="VenusProfile"
        component={VenusProfile}
        options={{
          headerShown: false,
        }}
      />
       <Stack.Screen 
         name="CompleteRiskProfile" 
         component={CompleteRiskProfile}  
         options={{ 
           headerShown: false 
         }}
       />
       <Stack.Screen 
          name="RiskSRRI" 
          component={RiskSRRI}  
          options={{ 
            headerShown: false 
          }}
        />
      <Stack.Screen 
          name="QuestAns" 
          component={QuestAns}  
          options={{ 
            headerShown: false 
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
        name="Goals"
        component={Goals}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen 
        name="SummaryGoals" 
        component={SummaryGoals}  
        options={{ 
          headerShown: false 
        }}
      />
    </Stack.Navigator>
  );
};
