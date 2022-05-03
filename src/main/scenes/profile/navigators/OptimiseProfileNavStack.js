import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {Icon} from 'react-native-elements';
import {ORANGE_RISK} from '../../../resources/styles/colours.js';
import {
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_STANDARD_SMALL,
} from '../../../resources/styles/typography.js';
import {LeftHeaderBackOnly, MiddleHeader} from '../../../sections/Headers.js';
import {CompleteProfileQueAnsScreen} from '../CompleteProfileQueAnsScreen.js';
import {OptimiseProfileScreen} from '../OptimiseProfileScreen.js';

const EsgProfileStack = createStackNavigator();

// Profile Screens
export const OptimiseProfileNavStack = ({navigation}) => {
  const {t} = useTranslation();
  return (
    <EsgProfileStack.Navigator
      mode="modal"
      initialRouteName="Profile"
      options={{headerShown: false}}>
      <EsgProfileStack.Screen
        name="OptimiseProfileScreen"
        component={OptimiseProfileScreen}
        options={{headerShown: false}}
      />
      <EsgProfileStack.Screen
        name="CompleteProfileQueAnsScreen"
        component={CompleteProfileQueAnsScreen}
        options={{headerShown: false}}
      />
    </EsgProfileStack.Navigator>
  );
};

const styles = StyleSheet.create({
  backButton: {
    height: '100%',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  closeIcon: {
    paddingLeft: '15%',
  },
});
