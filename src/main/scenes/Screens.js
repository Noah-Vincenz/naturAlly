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
import { RiskNavStack } from './venus/navigators/RiskNavStack';
import { GoalsNavStack } from './goals/navigators/GoalsNavStack';
import { DocsNavStack } from './docs/navigators/DocsNavStack';
import { ProfileNavStack } from './profile/navigators/ProfileNavStack';
import { PreferenceNavStack } from './preferences/PreferenceNavStack';
import { useTranslation } from 'react-i18next';
import { useSelector,useDispatch } from 'react-redux';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { FONT_FAMILY_NETTO_PRO } from 'resources/styles/fontfamily'
import { GREY_NORMAL,BLUE,GREY_EXTRA_DARK,GREY_EXTRA_DARK_1,BLUE_DARK,PRIMARY_ORANGE_DARK,GREEN_DARK,YELLOW, BLUE_MEDIUM,PINK  } from 'resources/styles/colours';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();


export function ScreensTabNavigator() {
  return (
    <Tab.Navigator
    initialRouteName="Home"
    screenOptions={{
      tabBarStyle: {
        backgroundColor: '#404040',
        height: Platform.OS === "ios" ? hp("15%") : hp("12%"),
      },
    }}
  >
    <Tab.Screen
      name="Home"
      options={{
        headerShown: false,
        tabBarLabel: ({ focused }) => {
          return (
            <View>
              <Text
                style={[
                  styles.labelText,
                  [
                    focused
                      ? { color: PRIMARY_ORANGE_DARK }
                      : { color: GREY_NORMAL },
                  ],
                ]}
              >
                Home
              </Text>
            </View>
          );
        },
        tabBarIcon: ({ color, focused }) =>
          focused ? (
            <Image
              source={require("resources/img/home-active.png")}
              color={color}
              style={styles.ICON_IMG}
            />
          ) : (
            <Image
              source={require("resources/img/home-inactive.png")}
              color={color}
              style={styles.ICON_IMG}
            />
          ),
      }}
      component={HomeNavStack}
    />

    <Tab.Screen
      name="Finances"
      options={{
        headerShown: false,
        tabBarLabel: ({ focused }) => {
          return (
            <View>
              <Text
                style={[
                  styles.labelText,
                  [
                    focused
                      ? { color: GREEN_DARK }
                      : { color: GREY_NORMAL },
                  ],
                ]}
              >
                Finances
              </Text>
            </View>
          );
        },
        tabBarIcon: ({ color, focused }) =>
          focused ? (
            <Image
              source={require("resources/img/finances-active.png")}
              color={color}
              style={styles.ICON_IMG}
            />
          ) : (
            <Image
              source={require("resources/img/finances-inactive.png")}
              color={color}
              style={styles.ICON_IMG}
            />
          ),
      }}
      component={FinancesNavStack}
    />

    <Tab.Screen
      name="Risk"
      options={{
        headerShown: false,
        tabBarLabel: ({ focused }) => {
          return (
            <View>
              <Text
                style={[
                  styles.labelText,
                  [
                    focused
                      ? { color: YELLOW }
                      : { color: GREY_NORMAL },
                  ],
                ]}
              >
                Risk
              </Text>
            </View>
          );
        },
        tabBarIcon: ({ color, focused }) =>
          focused ? (
            <Image
              source={require("resources/img/risk-active.png")}
              color={color}
              style={styles.ICON_IMG}
            />
          ) : (
            <Image
              source={require("resources/img/risk-inactive.png")}
              color={color}
              style={styles.ICON_IMG}
            />
          ),
      }}
      component={RiskNavStack}
    />

    <Tab.Screen
      name="Impact"
      options={{
        headerShown: false,
        tabBarLabel: ({ focused }) => {
          return (
            <View>
              <Text
                style={[
                  styles.labelText,
                  [
                    focused
                      ? { color: BLUE }
                      : { color: GREY_NORMAL },
                  ],
                ]}
              >
                Impact
              </Text>
            </View>
          );
        },
        tabBarIcon: ({ color, focused }) =>
          focused ? (
            <Image
              source={require("resources/img/impact-active.png")}
              color={color}
              style={styles.ICON_IMG}
            />
          ) : (
            <Image
              source={require("resources/img/impact-inactive.png")}
              color={color}
              style={styles.ICON_IMG}
            />
          ),
      }}
      component={ImpactNavStack}
    />

    <Tab.Screen
      name="Goals"
      options={{
        headerShown: false,
        tabBarLabel: ({ focused }) => {
          return (
            <View>
              <Text
                style={[
                  styles.labelText,
                  [
                    focused
                      ? { color: PINK }
                      : { color: GREY_NORMAL },
                  ],
                ]}
              >
                Goals
              </Text>
            </View>
          );
        },
        tabBarIcon: ({ color, focused }) =>
          focused ? (
            <Image
              source={require("resources/img/goals-active.png")}
              color={color}
              style={styles.ICON_IMG}
            />
          ) : (
            <Image
              source={require("resources/img/goals-inactive.png")}
              color={color}
              style={styles.ICON_IMG}
            />
          ),
      }}
      component={GoalsNavStack}
    />
  </Tab.Navigator>
  )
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
                source={require('resources/img/naturAlly-logo-light.png')}
                style={styles.logoImg}
              />
        }
            </View>
            <DrawerItemList {...props} />
            <DrawerItem label="Watchlist" />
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
  },
  ICON_IMG: {
    width: wp("10%"),
    height: wp("10%"),
  },
  labelText: {
    position: "relative",
    top: -hp("1.5%"),
    fontFamily:FONT_FAMILY_NETTO_PRO
  },
  labelTextDot: {
    textAlign: "center",
    fontSize: FONT_SIZE_SMALL,
    fontWeight:'bold'
  },
})
