import React, { useEffect, useState, useContext } from 'react';
import { ActivityIndicator, StyleSheet, Text, View, Button, Image, TouchableOpacity } from 'react-native';
import { Icon } from 'react-native-elements'
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { AddAccountScreen } from 'src/scenes/finances/AddAccountScreen.js';
import { AddCategoryScreen } from 'src/scenes/goals/AddCategoryScreen.js';
import { GoalsScreen } from 'src/scenes/GoalsScreen.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAsyncStorage } from '../util/StorageHelper';
import { GREEN_MINT, GREEN_TARGETS, GREY_LIGHT } from 'resources/styles/colours';
import { FONT_SIZE_SMALL, FONT_SIZE_STANDARD } from 'resources/styles/typography';
import { TransferScreen } from './finances/TransferScreen.js';
import { DirectDebitsScreen } from './finances/DirectDebitsScreen.js';
import { TransactionsScreen } from './finances/TransactionsScreen.js';
import { StandingOrdersScreen } from './finances/StandingOrdersScreen.js';
import { ChooseAccountScreen } from './finances/ChooseAccountScreen.js';
import { SelectRecipientScreen } from './finances/SelectRecipientScreen.js';
import { PaySomeoneNewScreen } from './finances/PaySomeoneNewScreen.js';
import { PayScreen } from './finances/PayScreen.js';
import { AccountInformationScreen } from './finances/AccountInformationScreen.js';
import { StackActions } from '@react-navigation/native';
import { ImpactScreen } from './ImpactScreen';
import { DocsScreen } from './DocsScreen';
import { LeftHeader, RightHeader } from 'sections/Headers.js'
import { AccountsScreen } from './AccountsScreen';
import { HomeScreen } from './HomeScreen';
import { InvestmentDetailsScreen } from './InvestmentDetailsScreen';
import { MyContext } from '../util/Context';
import { Ionicons } from '@expo/vector-icons';
import { FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from '../resources/styles/typography';
import { TransactionDetailsScreen } from './finances/TransactionDetailsScreen';
import { BLACK, GREY_DARK, GREY_EXTRA_LIGHT, GREY_MEDIUM, NEON_TURQUOISE, ORANGE_RISK, ORANGE_RISK_DARK, WHITE, WHITE_DARK } from '../resources/styles/colours';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer';
import IOSIcon from "react-native-vector-icons/Ionicons";
import { ProfileScreen } from './ProfileScreen';

const HomeStack = createStackNavigator();
const TransferStack = createStackNavigator();
const PayStack = createStackNavigator();
const TransactionsStack = createStackNavigator();
const AccountInformationStack = createStackNavigator();
const FinancesStack = createStackNavigator();
const ImpactStack = createStackNavigator();
const InvestmentStack = createStackNavigator();
const DocsStack = createStackNavigator();
const GoalsStack = createStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Home Screens
const HomeNavStack = () => {
  return (
    <HomeStack.Navigator initialRouteName="Home">
      <HomeStack.Screen name="Home" component={HomeScreen} options={{
        headerLeft: LeftHeader,
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_LARGE
        }
      }}/>
    </HomeStack.Navigator>
  );
}

// Finances Screen
const TransferNavStack = () => {
  return (
    <TransferStack.Navigator mode="modal" initialRouteName="Transfer between accounts">
      <TransferStack.Screen name="Transfer between accounts" component={TransferScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        }
      }}/>
      <TransferStack.Screen name="Choose account" component={ChooseAccountScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        }
      }}/>
    </TransferStack.Navigator>
  );
}

// Finances Screen
const PayNavStack = () => {
  return (
    <PayStack.Navigator mode="modal" initialRouteName="Make a payment">
      <PayStack.Screen name="Make a payment" component={PayScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        }
      }}/>
      <PayStack.Screen name="Select recipient" component={SelectRecipientScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        }
      }}/>
      <PayStack.Screen name="Pay someone new" component={PaySomeoneNewScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        }
      }}/>
    </PayStack.Navigator>
  );
}

// Finances Screen
const TransactionsNavStack = ({ navigation }) => {
  return (
    <TransactionsStack.Navigator mode="modal" initialRouteName="Transactions">
      <TransactionsStack.Screen name="Transactions" component={TransactionsScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        }
      }}/>
      <TransactionsStack.Screen name="Transaction Details" component={TransactionDetailsScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        },
        headerLeft: () => (
          <TouchableOpacity style={styles.backButton} onPress={() => {
            navigation.navigate('Transactions', {
              screen: 'Transactions' // this needs to be specifically stated to allow passing of params into nested navigator
            });
          }}>
            <Icon name="close" 
              style={styles.closeIcon} 
              color={ORANGE_RISK}
              size={35}
            />
          </TouchableOpacity>
        ),
      }}/>
    </TransactionsStack.Navigator>
  );
}

// Finances Screen
const AccountInformationNavStack = () => {
  return (
    <AccountInformationStack.Navigator initialRouteName="Account Information">
      <AccountInformationStack.Screen name="Account Information" component={AccountInformationScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        }
      }}/>
      <AccountInformationStack.Screen name="Transactions" component={TransactionsNavStack} options={{ headerShown: false }}/>
      <AccountInformationStack.Screen name="Direct Debits" component={DirectDebitsScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        }
      }}/>
      <AccountInformationStack.Screen name="Standing Orders" component={StandingOrdersScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        }
      }}/>
    </AccountInformationStack.Navigator>
  );
}

// Finances Screens
const FinancesNavStack = () => {
  const navigation = useNavigation();
  return (
    <FinancesStack.Navigator initialRouteName="Finances">
      <FinancesStack.Screen name="Finances" component={AccountsScreen} options={{
        style: {
          backgroundColor: '#CE4418',
          paddingBottom: 3
        },
        headerLeft: LeftHeader,
        headerRight: RightHeader,
        // headerTintColor: GREY_DARK,
        // headerStyle: {
        //   backgroundColor: GREY_DARK
        // },
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_LARGE
        }
      }}/>
      <FinancesStack.Screen name="Add Account" component={AddAccountScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        }
      }}/>
      <FinancesStack.Screen name="Transfer between accounts" component={TransferNavStack} options={{ headerShown: false }}/>
      <FinancesStack.Screen name="Make a payment" component={PayNavStack} options={{ headerShown: false }}/>
      <FinancesStack.Screen name="Account Information" component={AccountInformationNavStack} options={{ headerShown: false }}/>
    </FinancesStack.Navigator>
  );
}

// Impact Screens
const InvestmentNavStack = ({ navigation }) => {
  return (
    <InvestmentStack.Navigator mode="modal" initialRouteName="Impact">
      <InvestmentStack.Screen name="Impact" component={ImpactScreen} options={{
          headerLeft: LeftHeader,
          headerRight: RightHeader,
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_LARGE
          }
        }}/>
      <InvestmentStack.Screen name="Investment Details" component={InvestmentDetailsScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL
        },
        headerLeft: () => (
          <TouchableOpacity style={styles.backButton} onPress={() => {
            navigation.navigate('Impact', {
              screen: 'Impact' // this needs to be specifically stated to allow passing of params into nested navigator
            });
          }}>
            <Icon name="close" 
              style={styles.closeIcon} 
              color={ORANGE_RISK}
              size={35}
            />
          </TouchableOpacity>
        ),
      }}/>
    </InvestmentStack.Navigator>
  );
}

// Impact Screens
const ImpactNavStack = () => {
  return (
    <ImpactStack.Navigator initialRouteName="Impact">
        <ImpactStack.Screen name="Impact" component={InvestmentNavStack} options={{headerShown: false}}/>
    </ImpactStack.Navigator>
  );
}

// Goals Screens
const GoalsNavStack = () => {
  return (
    <GoalsStack.Navigator initialRouteName="Goals">
      <GoalsStack.Screen name="Goals" component={GoalsScreen} options={{
        headerLeft: LeftHeader,
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_LARGE
        }
      }}/>
      <GoalsStack.Screen name="Add Category" component={AddCategoryScreen}/>
    </GoalsStack.Navigator>
  );
}

// Docs Screens
const DocsNavStack = () => {
  return (
    <DocsStack.Navigator initialRouteName="Docs">
      <DocsStack.Screen name="Docs" component={DocsScreen} options={{
        headerLeft: LeftHeader,
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_LARGE
        }
      }}/>
    </DocsStack.Navigator>
  );
}

// Tab navigator for all screens
export function ScreensTabNavigator() {
  return (
    <Tab.Navigator initialRouteName="Finances"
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
              <Image
                source={require('resources/img/naturAlly-logo-dark.png')}
                style={styles.logoImg}
              />
            </View>
            <DrawerItemList {...props} />
            <DrawerItem label="Watchlist"/>
            <DrawerItem label="Discover"/>
            <DrawerItem label="Groups"/>
            <DrawerItem label="Events"/>
            <DrawerItem label="Copy People"/>
            <DrawerItem label="Logout" onPress={signOut}/>
          </DrawerContentScrollView>
        )
    }}>
      <Drawer.Screen name="Profile" component={ProfileScreen} options={{ 
        // drawerIcon: config => 
        //   <Image
        //     source={require('resources/img/profile.png')}
        //     style={styles.drawerIconImg}
        //   />,
        drawerLabel: 'Profile' 
      }}/>
      <Drawer.Screen name="Management" component={ScreensTabNavigator} options={{ drawerLabel: 'Management' }}/>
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
    marginTop: '2%',
    flex: 1,
    resizeMode: 'contain',
  },
  backButton: {
    height: '100%',
    justifyContent: 'center',
    backgroundColor: 'transparent'
  },
  closeIcon: {
    paddingLeft: '15%',
  }
})
