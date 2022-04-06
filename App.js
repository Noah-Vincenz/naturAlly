import React, { useEffect, useState, useMemo, useReducer } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import {
  StyleSheet
} from 'react-native';
import Splash from './screens/Splash';
import Login from './screens/Login';
import Register from './screens/Register';
import VerificationCode from './screens/VerificationCode';
import ColorSelection from './screens/ColorSelection';
import Home from './screens/Home';
import DrawerNavigation from "./navigations/DrawerNavigation";

import VenusProfile from './screens/Venus/VenusProfile';
import RiskSRRI from './screens/Venus/RiskSRRI';
import QuestAns from './screens/Venus/QuestAns';


// import {
//   FONT_SIZE_STANDARD,
//   FONT_WEIGHT_REGULAR,
// } from "./src/main/resources/styles/typography";

// import {
//   BLACK,
//   DARK_BACKGROUND,
//   NEON_TURQUOISE,
//   GREEN_HOME_DARK,
//   WHITE_DARK,
//   GREY_DARK,
//   GREEN_TARGETS_DARK,
//   GREY_EXTRA_DARK,
//   GREEN_HOME,
//   GREEN_TARGETS,
//   ORANGE_RISK,
//   ORANGE_RISK_DARK,
// } from "./src/main/resources/styles/colours";

const Stack = createStackNavigator();


const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="QuestAns">
        <Stack.Screen name="Splash" component={Splash}  options={{ headerShown: false }}/>
        <Stack.Screen name="Login" component={Login}  options={{ headerShown: false }}/>
        <Stack.Screen name="Register" component={Register}  options={{ headerShown: false }}/>
        <Stack.Screen name="VerificationCode" component={VerificationCode}  options={{ headerShown: false }}/>
        <Stack.Screen name="ColorSelection" component={ColorSelection}  options={{ headerShown: false }}/>
        <Stack.Screen name="DrawerNavigation" component={DrawerNavigation}  options={{ headerShown: false }}/>
    
        <Stack.Screen name="VenusProfile" component={VenusProfile}  options={{ headerShown: false }}/>
        <Stack.Screen name="RiskSRRI" component={RiskSRRI}  options={{ headerShown: false }}/>
        <Stack.Screen name="QuestAns" component={QuestAns}  options={{ headerShown: false }}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  
});

export default App;