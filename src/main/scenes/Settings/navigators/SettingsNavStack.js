import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_STANDARD_SMALL,
} from '../../../resources/styles/typography';
import {
  LeftHeader,
  LeftHeaderIcon,
  RightHeader,
} from '../../../sections/Headers';
import SettingScreen from '../SettingScreen';

import EditProfile from '../EditProfile/EditProfile';
import ChangePassword from '../ChangePassword/ChangePassword';

const SettingStack = createStackNavigator();

export const SettingsNavStack = ({ route, navigation }) => {
  const { t } = useTranslation();
  return (
    <SettingStack.Navigator
      initialRouteName="SettingScreen">
      <SettingStack.Screen
        name="SettingScreen"
        component={SettingScreen}
        options={{ headerShown: false }}
      />
      <SettingStack.Screen
        name="EditProfile"
        component={EditProfile}
        options={{ headerShown: false }}
      />
      <SettingStack.Screen
        name="ChangePassword"
        component={ChangePassword}
        options={{ headerShown: false }}
      />
    </SettingStack.Navigator>
  );
};
