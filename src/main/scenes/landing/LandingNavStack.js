import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {
  LeftHeader,
  LeftHeaderIcon,
  RightHeader,
  LeftHeaderBackIcon,
} from 'sections/Headers.js';
import {SignIn} from '../SignIn';
import {Signup} from '../Signup';
import {ForgotPasswordScreen} from './ForgotPasswordScreen';
import {VerificationCode} from '../VerificationCode';
import {ColorSelection} from '../ColorSelection';
import {NewPasswordScreen} from '../NewPassWord';
import {FONT_FAMILY_NETTO_PRO} from 'resources/styles/fontfamily';
import {useSelector} from 'react-redux';
import {FaceIdTouchId} from '../faceIdTouchId';
import MyFamily from '../MyFamily';
import {CommonActions} from '@react-navigation/native';

const LandingStack = createStackNavigator();

// Home Screens
export const LandingNavStack = ({navigation}) => {
  const state = useSelector(state => state.authReducer.userToken);
  return (
    <LandingStack.Navigator initialRouteName="Sign In">
      {state == null || state.loggedIn === false ? (
        <>
          <LandingStack.Screen
            name="Sign In"
            component={SignIn}
            options={{
              title: '',
              headerBackTitle: 'null',
              headerBackTitleVisible: false,
              headerShown: false,
              //animationTypeForReplace: state.isSignout ? 'pop' : 'push' // pop animation when logging out -- shows glimpse of back button
            }}
          />

          <LandingStack.Screen
            name="Sign Up"
            component={Signup}
            options={{
              title: '',
              headerBackTitle: 'null',
              headerBackTitleVisible: false,
              headerShown: false,
              //animationTypeForReplace: state.isSignout ? 'pop' : 'push' // pop animation when logging out -- shows glimpse of back button
            }}
          />

          <LandingStack.Screen
            name="Verification Code"
            component={VerificationCode}
            options={{
              title: '',
              headerBackTitle: 'null',
              headerBackTitleVisible: false,
              headerShown: false,
              //animationTypeForReplace: state.isSignout ? 'pop' : 'push' // pop animation when logging out -- shows glimpse of back button
            }}
          />

          <LandingStack.Screen
            name="Forgot Password"
            component={ForgotPasswordScreen}
            options={{
              headerLeft: props => (
                <LeftHeaderBackIcon
                  {...props}
                  navigationScreen="Sign In"
                  navigation={navigation}
                />
              ),
              title: '',
              headerBackTitle: 'null',
              headerBackTitleVisible: false,
              headerStyle: {
                elevation: 0,
                shadowOpacity: 0,
                borderBottomWidth: 0,
              },
              //animationTypeForReplace: state.isSignout ? 'pop' : 'push' // pop animation when logging out -- shows glimpse of back button
            }}
          />
          <LandingStack.Screen
            name="New Password"
            component={NewPasswordScreen}
            options={{
              headerLeft: props => (
                <LeftHeaderBackIcon
                  {...props}
                  navigationScreen="Forgot Password"
                  navigation={navigation}
                />
              ),
              title: '',
              headerBackTitle: 'null',
              headerBackTitleVisible: false,
              headerStyle: {
                elevation: 0,
                shadowOpacity: 0,
                borderBottomWidth: 0,
              },
              //animationTypeForReplace: state.isSignout ? 'pop' : 'push' // pop animation when logging out -- shows glimpse of back button
            }}
          />
        </>
      ) : state.loggedIn === true && state.isBiometricAgreed === 'NoResponse' ? (
        <>
          <LandingStack.Screen
            name="Face Id"
            component={FaceIdTouchId}
            options={{
              title: '',
              headerBackTitle: 'null',
              headerBackTitleVisible: false,
              headerShown: false,
            }}
          />
        </>
      ) : (
        <>
          <LandingStack.Screen
            name="Color Selection"
            component={ColorSelection}
            options={{
              title: 'naturAlly',
              headerLeft: LeftHeaderIcon,
              headerTitleAlign: 'center',
              headerStyle: {
                shadowColor: 'transparent',
              },
              headerTitleStyle: {
                fontFamily: FONT_FAMILY_NETTO_PRO,
              },
            }}
          />
          <LandingStack.Screen
            name="My Family"
            component={MyFamily}
            options={{
              title: 'naturAlly',
              headerLeft: LeftHeaderIcon,
              headerTitleAlign: 'center',
              headerStyle: {
                shadowColor: 'transparent',
              },
              headerTitleStyle: {
                fontFamily: FONT_FAMILY_NETTO_PRO,
              },
            }}
          />
        </>
      )}
    </LandingStack.Navigator>
  );
};
