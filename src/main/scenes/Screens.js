import React, { useEffect, useState, useContext } from 'react';
import { ActivityIndicator, StyleSheet, Text, View, Button, Image, TouchableOpacity } from 'react-native';
import { Icon } from 'react-native-elements'
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { AddAccountScreen } from 'src/scenes/finances/AddAccountScreen.js';
import { AddCategoryScreen } from 'src/scenes/goals/AddCategoryScreen.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAsyncStorage } from '../util/StorageHelper';
import { GREEN_MINT, GREEN_TARGETS, GREY_LIGHT } from 'resources/styles/colours';
import { FONT_SIZE_SMALL, FONT_SIZE_STANDARD } from 'resources/styles/typography';
import { PayScreen } from './finances/PayScreen.js';
import { StackActions } from '@react-navigation/native';
import { DocsScreen } from './docs/DocsScreen';
import { LeftHeader, RightHeader } from 'sections/Headers.js'
import { AccountsScreen } from './finances/AccountsScreen';
import { MyContext } from '../util/Context';
import { Ionicons } from '@expo/vector-icons';
import { FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from '../resources/styles/typography';
import { TransactionDetailsScreen } from './finances/TransactionDetailsScreen';
import { BLACK, GREY_DARK, GREY_EXTRA_LIGHT, GREY_MEDIUM, NEON_TURQUOISE, ORANGE_RISK, ORANGE_RISK_DARK, WHITE, WHITE_DARK } from '../resources/styles/colours';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer';
import IOSIcon from "react-native-vector-icons/Ionicons";
import { ProfileScreen } from './profile/ProfileScreen';
import { HomeNavStack } from './home/HomeNavStack';
import { FinancesNavStack } from './finances/navigators/FinancesNavStack';
import { ImpactNavStack } from './impact/navigators/ImpactNavStack';
import { ImpactScreen } from './impact/ImpactScreen';
import { GoalsNavStack } from './goals/navigators/GoalsNavStack';
import { DocsNavStack } from './docs/navigators/DocsNavStack';
import { ProfileNavStack } from './profile/navigators/ProfileNavStack';
import { PreferenceNavStack } from './preferences/PreferenceNavStack';
import { useTranslation } from 'react-i18next';
import { useSelector,useDispatch } from 'react-redux';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Tab navigator for all screens
export function ScreensTabNavigator() {
  return (
    <Tab.Navigator initialRouteName='Home'
      screenOptions={({ route }) => ({
        tabBarLabel:() => {return null},
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name == 'Home') {
            iconName = focused ? require('resources/img/home-dark.png') : require('resources/img/home-dark-gr.png');
          } else if (route.name == 'Finances') {
            iconName = focused ? require('resources/img/finances-dark.png') : require('resources/img/finances-dark-gr.png');
          } else if (route.name == 'Impact') {
            iconName = focused ? require('resources/img/impact-dark.png') : require('resources/img/impact-dark-gr.png');
          } else if (route.name == 'Goals') {
            iconName = focused ? require('resources/img/goals-dark.png') : require('resources/img/goals-dark-gr.png');
          } else if (route.name == 'Docs') {
            iconName = focused ? require('resources/img/docs-dark.png') : require('resources/img/docs-dark-gr.png');
          }
          return <Image source={iconName} style={styles.tabIconImg}/>;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeNavStack}/>
      <Tab.Screen name="Finances" component={FinancesNavStack}/>
      <Tab.Screen name="Impact" component={ImpactNavStack}/>
      <Tab.Screen name="Goals" component={GoalsNavStack}/>
      <Tab.Screen name="Docs" component={DocsNavStack}/>
    </Tab.Navigator>
  );
}

export function MyDrawer() {
  const { signOut } = useContext(MyContext);
  const { t } = useTranslation();
  const theme = useSelector((state) => state.ThemeReducer.theme)
  return (
    <Drawer.Navigator 
      initialRouteName="Management" 
      // openByDefault
      // drawerType={'back'} // or 'permanent' -- back pushes outer contents to side
      // drawerStyle={{width: '75%'}}
      overlayColor="transparent"
      drawerContent={props => {
        return (
          <DrawerContentScrollView {...props}>
            <View style={styles.logoView}>
              {theme.mode ==="dark"?
              <Image
                source={require('resources/img/naturAlly-logo-dark.png')}
                style={styles.logoImg}
              />
              :
              <Image
                source={require('resources/img/naturAlly-logo-light.png')}//TODO: Only the dark version of the Logo without text exists -> has to bechanged later!
                style={styles.logoImg}
              />
        }
            </View>
            <DrawerItemList {...props} />
            <DrawerItem label="Watchlist"/>
            <DrawerItem label="Discover"/>
            <DrawerItem label="Groups"/>
            <DrawerItem label="Events"/>
            <DrawerItem label="Copy People"/>
            <DrawerItem label="Invite Friends"/>
            <DrawerItem label="Logout" onPress={signOut}/>
          </DrawerContentScrollView>
        )
    }}>
      <Drawer.Screen name="Profile" component={ProfileNavStack} options={{ 
        headerShown: false,
        drawerLabel: t("Drawer.Profile")
      }}/>
      <Drawer.Screen name="Management" component={ScreensTabNavigator} options={{ drawerLabel: t("Drawer.Management") }}/>
      <Drawer.Screen name="Preferences" component={PreferenceNavStack}/>
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  logoView: {
    height: '20%',
    marginVertical: '3%'
  },
  logoImg: {
    flex: 1,
    width: null,
    height: null,
    resizeMode: 'contain',
  },
  drawerIconImg: {
    height: 40,
    width: 40
  },
  tabIconImg: {
    marginVertical: '5%',
    flex: 1,
    resizeMode: 'contain',
  }
})
