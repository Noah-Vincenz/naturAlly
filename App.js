import React from "react";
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
import DrawerNavigation from "./navigations/DrawerNavigation";

import IncomeCont from "./screens/Mars/IncomeCont"



const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="IncomeCont">
        <Stack.Screen name="Splash" component={Splash}  options={{ headerShown: false }}/>
        <Stack.Screen name="Login" component={Login}  options={{ headerShown: false }}/>
        <Stack.Screen name="Register" component={Register}  options={{ headerShown: false }}/>
        <Stack.Screen name="VerificationCode" component={VerificationCode}  options={{ headerShown: false }}/>
        <Stack.Screen name="ColorSelection" component={ColorSelection}  options={{ headerShown: false }}/>
        <Stack.Screen name="DrawerNavigation" component={DrawerNavigation}  options={{ headerShown: false }}/>
        <Stack.Screen name="IncomeCont" component={IncomeCont}  options={{ headerShown: false }}/>     
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  
});

export default App;

//goal section
{/* <Stack.Screen name="MyFamily" component={MyFamily}  options={{ headerShown: false }}/> */}