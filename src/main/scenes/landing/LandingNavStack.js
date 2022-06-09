import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { LeftHeader, LeftHeaderIcon, RightHeader } from "sections/Headers.js";
import { SignIn } from "../SignIn";
import { Signup } from "../Signup";
import { ForgotPasswordScreen } from "./ForgotPasswordScreen";
import { VerificationCode } from "../VerificationCode";
import { ColorSelection } from "../ColorSelection";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";

const LandingStack = createStackNavigator();

// Home Screens
export const LandingNavStack = () => {
  return (
    <LandingStack.Navigator
      initialRouteName="Color Selection"
    >
      <LandingStack.Screen
        name="Sign In"
        component={SignIn}
        options={{
          title: "",
          headerBackTitle: "null",
          headerBackTitleVisible: false,
          headerShown: false
          //animationTypeForReplace: state.isSignout ? 'pop' : 'push' // pop animation when logging out -- shows glimpse of back button
        }}
      />

      <LandingStack.Screen
        name="Sign Up"
        component={Signup}
        options={{
          title: "",
          headerBackTitle: "null",
          headerBackTitleVisible: false,
          headerShown:false
          //animationTypeForReplace: state.isSignout ? 'pop' : 'push' // pop animation when logging out -- shows glimpse of back button
        }}
      />

      <LandingStack.Screen
        name="Verification Code"
        component={VerificationCode}
        options={{
          title: "",
          headerBackTitle: "null",
          headerBackTitleVisible: false,
          headerShown:false
          //animationTypeForReplace: state.isSignout ? 'pop' : 'push' // pop animation when logging out -- shows glimpse of back button
        }}
      />

      <LandingStack.Screen
        name="Color Selection"
        component={ColorSelection}
        // options={{
        //   title: "",
        //   headerBackTitle: "null",
        //   headerBackTitleVisible: false,
        //   //animationTypeForReplace: state.isSignout ? 'pop' : 'push' // pop animation when logging out -- shows glimpse of back button
        // }}
        options={{
          title:"naturAlly",
          headerLeft: LeftHeaderIcon,
          headerTitleAlign: 'center',
          headerTitleStyle: {
            fontFamily: FONT_FAMILY_NETTO_PRO
          }
        }}
      />


      <LandingStack.Screen
        name="Forgot Password"
        component={ForgotPasswordScreen}
        options={{
          title: "",
          headerBackTitle: "null",
          headerBackTitleVisible: false,
          //animationTypeForReplace: state.isSignout ? 'pop' : 'push' // pop animation when logging out -- shows glimpse of back button
        }}
      />
    </LandingStack.Navigator>
  );
};
