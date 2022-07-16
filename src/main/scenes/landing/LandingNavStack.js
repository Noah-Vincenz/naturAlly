import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { LeftHeader, RightHeader } from 'sections/Headers.js'
import { SignInScreen } from '../SignInScreen';
import { ForgotPasswordScreen } from './ForgotPasswordScreen';
import { SignUpScreen } from '../SignUpScreen'

const LandingStack = createStackNavigator();

// Home Screens
export const LandingNavStack = () => {
  return (
    <LandingStack.Navigator initialRouteName="Sign In" screenOptions={{headerShown: false}}>
      <LandingStack.Screen
          name="Sign In"
          component={SignInScreen}
          options={{
            title: '',
            headerBackTitle: 'null',
            headerBackTitleVisible: false,
            //animationTypeForReplace: state.isSignout ? 'pop' : 'push' // pop animation when logging out -- shows glimpse of back button
          }}
        />

      <LandingStack.Screen
          name="Sign Up"
          component={SignUpScreen}
          options={{
            title: '',
            headerBackTitle: 'null',
            headerBackTitleVisible: false,
          }}
        />
        
      <LandingStack.Screen
          name="Forgot Password"
          component={ForgotPasswordScreen}
          options={{
            title: '',
            headerBackTitle: 'null',
            headerBackTitleVisible: false,
            //animationTypeForReplace: state.isSignout ? 'pop' : 'push' // pop animation when logging out -- shows glimpse of back button
          }}
        />
        
    </LandingStack.Navigator>
  );
}