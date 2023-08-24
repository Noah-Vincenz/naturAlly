import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from '@react-navigation/drawer';
import {getFocusedRouteNameFromRoute} from '@react-navigation/native';
import React, {useContext} from 'react';
import {useTranslation} from 'react-i18next';
import {Image, StyleSheet, View, Text, Linking, Alert} from 'react-native';
import {useSelector} from 'react-redux';
import {MyContext} from '../util/Context';
import {DocsNavStack} from './docs/navigators/DocsNavStack';
import {ImpactNavStack} from './impact/navigators/ImpactNavStack';
import {FinancesNavStack} from './finances/navigators/FinancesNavStack';
import {GoalsNavStack} from './goals/navigators/GoalsNavStack';
import {HomeNavStack} from './home/HomeNavStack';
import {CompleteRiskProfilingScreen} from './risk/CompleteRiskProfilingScreen';
import {RiskNavStack} from './risk/navigators/RiskNavStack';
import {PreferenceNavStack} from './preferences/PreferenceNavStack';
import {ImpactProfilingScreen} from './impact/ImpactProfilingScreen.js';
import {ProfileNavStack} from './profile/navigators/ProfileNavStack';
import {RiskProfilingScreen} from './risk/RiskProfilingScreen';
import {SettingsNavStack} from './Settings/navigators/SettingsNavStack';
import Toast from 'react-native-toast-message';
import {signOutManagement} from '../../main/state/auth/action-creator';
import {getAsyncStorage, removeAsyncStorage} from '../util/StorageHelper';
import {useDispatch} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Tab navigator for all screens
export function ScreensTabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Home1"
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarLabel: () => {
          return null;
        },
        tabBarIcon: ({focused, color, size}) => {
          let iconName;
          let iconName2;
          // TODO: double-check the below
          if (route.name === 'Home1') {
            iconName = focused
              ? require('resources/img/home-active.png')
              : require('resources/img/home-inactive.png');
          } else if (route.name === 'Finance') {
            iconName2 = focused
              ? require('resources/img/finances-active.png')
              : require('resources/img/finances-inactive.png');
            return <Image source={iconName2} style={styles.tabIconImg2} />;
          } else if (route.name === 'RiskLoadingScreen1') {
            iconName = focused
              ? require('resources/img/risk-active.png')
              : require('resources/img/risk-inactive.png');
          } else if (route.name === 'Goal') {
            iconName = focused
              ? require('resources/img/goals-active.png')
              : require('resources/img/goals-inactive.png');
          } else if (route.name === 'ImpactScreen') {
            iconName = focused
              ? require('resources/img/impact-active.png')
              : require('resources/img/impact-inactive.png');
          }
          return <Image source={iconName} style={styles.tabIconImg} />;
        },
      })}>
      <Tab.Screen name="Home1" component={HomeNavStack} />
      <Tab.Screen
        name="Finance"
        component={FinancesNavStack}
        options={({route}) => ({
          tabBarStyle: (route => isTabBarVisible(route))(route),
        })}
        style={styles.tab}
      />
      <Tab.Screen
        name="RiskLoadingScreen1"
        component={RiskNavStack}
        options={({route}) => ({
          tabBarStyle: (route => isTabBarVisible(route))(route),
        })}
      />
      <Tab.Screen
        name="ImpactScreen"
        component={ImpactNavStack}
        options={({route}) => ({
          tabBarStyle: (route => isTabBarVisible(route))(route),
        })}
      />
      <Tab.Screen
        name="Goal"
        component={GoalsNavStack}
        options={({route}) => ({
          tabBarStyle: (route => isTabBarVisible(route))(route),
        })}
      />
      {/* <Tab.Screen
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
      /> */}
      {/* <Tab.Screen name="Docs" component={DocsNavStack} /> */}

      {/* <Tab.Screen
        name="Docs"
        component={ImpactNavStack}
        options={({ route }) => ({
          tabBarStyle: (route => isTabBarVisible(route))(route),
        })}
      /> */}
    </Tab.Navigator>
  );
}

const isTabBarVisible = route => {
  const routeName = getFocusedRouteNameFromRoute(route) ?? route.name;
  if (
    routeName === 'RiskLoadingScreen1' ||
    routeName === 'ImpactLoadingScreen' ||
    routeName === 'Goal' ||
    routeName === 'Finance'
  ) {
    return {display: 'none'};
  }
  return;
};

const comingSoonToast = () => {
  return Toast.show({
    type: 'customToast',
    text1: 'Coming Soon',
  });
};

export function MyDrawer({navigation}) {
  const dispatch = useDispatch();
  const {signOut} = useContext(MyContext);

  const userData = useSelector(state => state.authReducer);
  // console.debug('user data++++', userData);

  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);

  return (
    <Drawer.Navigator
      initialRouteName="Management"
      // openByDefault
      // drawerType={'back'} // or 'permanent' -- back pushes outer contents to side
      // drawerStyle={{width: '75%'}}
      overlayColor="transparent"
      drawerContent={props => {
        const {state, ...rest} = props;
        const excludeNames = [
          'RiskProfilingScreen',
          'CompleteRiskProfilingScreen',
          'ImpactProfileScreen1',
        ];
        const newState = {...state};
        newState.routes = newState.routes.filter(
          item => excludeNames.indexOf(item.name) === -1,
        );
        return (
          <>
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

            {/* <DrawerItemList {...props} /> */}
            <DrawerContentScrollView scrollEnabled={true} {...props}>
              <DrawerItemList state={newState} {...rest} />
              <DrawerItem
                label={t('Drawer.Community')}
                onPress={() => comingSoonToast()}
              />
              <DrawerItem
                label={t('Drawer.Balance')}
                onPress={() => comingSoonToast()}
              />
              <DrawerItem
                label={t('Drawer.Events')}
                onPress={() => comingSoonToast()}
              />
              <DrawerItem
                label={t('Drawer.InviteFriends')}
                onPress={() => comingSoonToast()}
              />
              <DrawerItem
                label="FAQ"
                onPress={async () => {
                  const url = 'https://naturally.finance/en/faq/';
                  const supported = await Linking.canOpenURL(url); // To check if URL is supported or not.
                  if (supported) {
                    await Linking.openURL(url); // It will open the URL on browser.
                  } else {
                    return comingSoonToast();
                  }
                }}
              />
              <DrawerItem
                label={t('Drawer.Imprint')}
                onPress={async () => {
                  const url = 'https://naturally.finance/en/impressum/';
                  const supported = await Linking.canOpenURL(url); // To check if URL is supported or not.
                  if (supported) {
                    await Linking.openURL(url); // It will open the URL on browser.
                  } else {
                    return comingSoonToast();
                  }
                }}
              />
              <DrawerItem
                label={t('Drawer.Logout')}
                onPress={async () => {
                  console.debug('RESETTING ALL ASYNC STORAGE');
                  await AsyncStorage.removeItem('token');
                  await AsyncStorage.removeItem('user_data');
                  await AsyncStorage.removeItem('User_data');
                  await AsyncStorage.removeItem('userInfo');
                  await AsyncStorage.removeItem('riskProfilingScore');
                  await AsyncStorage.removeItem('esgScore');
                  await AsyncStorage.removeItem('portfolioList');
                  await AsyncStorage.removeItem('checkForAllAnswersGiven');
                  await AsyncStorage.removeItem('esgProfile');
                  await AsyncStorage.removeItem('srriProfile');
                  await AsyncStorage.removeItem('srriRecommendations');
                  await AsyncStorage.removeItem('pensionRecommendations');
                  await AsyncStorage.removeItem('propertyRecommendations');
                  console.debug('ASYNC STORAGE ALL RESET');
                  signOut();
                }}
              />
            </DrawerContentScrollView>
            <View style={styles.textLayout}>
              <Text style={{color: theme.PRIMARY_TEXT_COLOR}}>
                watch. decide. change.
              </Text>
            </View>
          </>
        );
      }}>
      <Drawer.Screen
        name="Profile1"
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
      <Drawer.Screen
        name="Setting"
        component={SettingsNavStack}
        options={{
          headerShown: false,
          drawerLabel: t('Drawer.Settings'),
        }}
      />

      <Drawer.Screen
        name="RiskProfilingScreen"
        component={RiskProfilingScreen}
      />
      <Drawer.Screen
        name="CompleteRiskProfilingScreen"
        component={CompleteRiskProfilingScreen}
      />
      <Drawer.Screen
        name="ImpactProfileScreen1"
        component={ImpactProfilingScreen}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  logoView: {
    height: '16%',
    marginVertical: '3%',
    marginTop: 40,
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
    height: 48,
    width: 48,
  },
  tabIconImg2: {
    marginVertical: '5%',
    flex: 1,
    resizeMode: 'contain',
    height: 48,
    width: 48,
  },
  textLayout: {
    textAlign: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
});
