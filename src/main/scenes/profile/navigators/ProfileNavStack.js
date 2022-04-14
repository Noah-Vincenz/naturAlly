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
import {ProfileScreen} from '../ProfileScreen.js';
import {EsgProfilingNavStack} from './EsgProfilingNavStack.js';
import {EsgProfilingNewNavStack} from './EsgProfilingNewNavStack.js';
import {OptimiseProfileNavStack} from './OptimiseProfileNavStack.js';
import {RiskProfilingNavStack} from './RiskProfilingNavStack.js';
import {RiskProfilingNewNavStack} from './RiskProfilingNewNavStack.js';
const ProfileStack = createStackNavigator();

// Profile Screens
export const ProfileNavStack = ({navigation}) => {
  const {t} = useTranslation();
  return (
    <ProfileStack.Navigator initialRouteName="Profile">
      <ProfileStack.Screen
        name="Profile"
        component={ProfileScreen}
        options={({route}) => ({
          headerTitleAlign: 'center',
          headerTitle: () => <MiddleHeader name={t(`${route.name}.header`)} />,
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL,
          },
          headerLeft: LeftHeaderBackOnly,
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_LARGE,
          },
        })}
      />

      <ProfileStack.Screen
        name="Risk Profiling"
        component={RiskProfilingNavStack}
        options={{headerShown: false}}
      />

      <ProfileStack.Screen
        name="Risk New Profiling"
        component={RiskProfilingNewNavStack}
        options={{headerShown: false}}
      />

      <ProfileStack.Screen
        name="ESG New Profiling"
        component={EsgProfilingNewNavStack}
        options={{headerShown: false}}
      />
      <ProfileStack.Screen
        name="ESG Profiling"
        component={EsgProfilingNavStack}
        options={{headerShown: false}}
      />
      <ProfileStack.Screen
        name="OptimiseProfileScreen"
        component={OptimiseProfileNavStack}
        options={{headerShown: false}}
      />
      <ProfileStack.Screen
        name="CompleteProfileQueAnsScreen"
        component={CompleteProfileQueAnsScreen}
        options={{
          headerLeft: () => (
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => {
                navigation.navigate('Profile', {
                  screen: 'Profile', // this needs to be specifically stated to allow passing of params into nested navigator
                });
              }}>
              <Icon
                name="keyboard-arrow-left"
                style={styles.closeIcon}
                color={ORANGE_RISK}
                size={35}
              />
            </TouchableOpacity>
          ),
        }}
      />
    </ProfileStack.Navigator>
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
