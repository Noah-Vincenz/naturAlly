import React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';

import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {FONT_SIZE_SMALL_15} from 'resources/styles/typography';
import CurrentSavingScreen from '../CurrentSavingScreen';
import {DepotInformationNavStack} from './DepotInformationNavStack';
import {PortfolioNavStack} from './PortfolioNavStack';
import InvestmentScreen from '../InvestmentScreen';
import {useSelector} from 'react-redux';
import {GREY_DARK_EXTRA} from '../../../resources/styles/colours';
import { useTranslation } from 'react-i18next';

const FinanceTabStack = createMaterialTopTabNavigator();

export const FinanceTabNavStack = ({route, navigation}) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const {t} = useTranslation();

  return (
    <FinanceTabStack.Navigator
      screenOptions={{
        tabBarLabelStyle: {fontSize: FONT_SIZE_SMALL_15},
        tabBarItemStyle: {height: hp('5%')},
      }}>
      <FinanceTabStack.Screen
        name="CurrentSavingScreen"
        component={CurrentSavingScreen}
        options={({navigation, route}) => {
          const state = navigation.getState();
          const isFocused = state.routes[state.index].key === route.key;
          return {
            tabBarLabel: t('Finances.Screens.CurrentSaving'),
            tabBarIndicatorStyle: {
              backgroundColor: isFocused
                ? theme.PRIMARY_TEXT_COLOR
                : GREY_DARK_EXTRA,
            },
          };
        }}
      />
      <FinanceTabStack.Screen
        name="Investment"
        component={InvestmentScreen}
        options={({navigation, route}) => {
          const state = navigation.getState();
          const isFocused = state.routes[state.index].key === route.key;
          return {
            tabBarLabel: t('Finances.Screens.Investment'),
            tabBarIndicatorStyle: {
              backgroundColor: isFocused
                ? theme.PRIMARY_TEXT_COLOR
                : GREY_DARK_EXTRA,
            },
          };
        }}
      />
      {/* <FinanceTabStack.Screen name='Upcoming Events' component={CardInformationNavStack} /> */}
    </FinanceTabStack.Navigator>
  );
};
