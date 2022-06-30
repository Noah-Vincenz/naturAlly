import React, { useContext } from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FONT_SIZE_SMALL } from 'resources/styles/typography';
import { MyContext } from '../util/Context';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer';
import { HomeNavStack } from './home/HomeNavStack';
import { FinancesNavStack } from './finances/navigators/FinancesNavStack';
import { ImpactNavStack } from './impact/navigators/ImpactNavStack';
import { ProfileNavStack } from './profile/navigators/ProfileNavStack';
import { PreferenceNavStack } from './preferences/PreferenceNavStack';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { FONT_FAMILY_NETTO_PRO } from 'resources/styles/fontfamily'
import { GREY_NORMAL  } from 'resources/styles/colours';
import { GoalsNavStack } from './goals/navigators/GoalsNavStack';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();


export function ScreensTabNavigator() {
  const theme = useSelector((state) => state.ThemeReducer.theme)
  return (
    <Tab.Navigator
    initialRouteName="Home"
    screenOptions={{
      tabBarStyle: {
        backgroundColor: '#272727',
        height: Platform.OS === "ios" ? hp("15%") : hp("12%"),
      },
    }}
  >
    <Tab.Screen
      name="HomeScreen"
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
                      ? { color: theme.ORANGE_SUN }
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
                      ? { color: theme.GREEN_MERCURY }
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
                      ? { color: theme.BLUE_EARTH }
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
                      ? { color: theme.RED_MARS }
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
  const {signOut} = useContext(MyContext);
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  return (
    <Drawer.Navigator 
    
      initialRouteName="Profile" 
      // openByDefault
      // drawerType={'back'} // or 'permanent' -- back pushes outer contents to side
      // drawerStyle={{width: '75%'}}
      overlayColor="transparent"
      drawerContent={props => {
        return (
          <DrawerContentScrollView {...props}>
            <View style={styles.logoView}>
              {theme.mode === 'dark' ? (
                <Image
                  source={require('resources/img/naturAlly-logo-dark.png')}
                  style={styles.logoImg}
                />
              ) : (
                <Image
                  source={require('resources/img/naturAlly-logo-light.png')}
                  style={styles.logoImg}
                />
              )}
            </View>
            <DrawerItemList {...props} />
            <DrawerItem label="Watchlist" />
            <DrawerItem label="Discover" />
            <DrawerItem label="Groups" />
            <DrawerItem label="Events" />
            <DrawerItem label="Copy People" />
            <DrawerItem label="Invite Friends" />
            <DrawerItem label="Logout" onPress={signOut} />
          </DrawerContentScrollView>
        );
      }}>
      <Drawer.Screen
        name="Profile"
        component={ProfileNavStack}
        options={{
          headerShown: false,
          drawerLabel: t('Drawer.Profile'),
        }}
      />
      <Drawer.Screen
        name="Management"
        component={ScreensTabNavigator}
        options={{drawerLabel: t('Drawer.Management')}}
      />
      <Drawer.Screen name="Preferences" component={PreferenceNavStack} />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  logoView: {
    height: '20%',
    marginVertical: '3%',
  },
  logoImg: {
    flex: 1,
    width: null,
    height: null,
    resizeMode: 'contain',
  },
  drawerIconImg: {
    height: 40,
    width: 40,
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
