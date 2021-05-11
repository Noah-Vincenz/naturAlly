import React, { useEffect, useState } from 'react';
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
import { MyContext } from '../util/Context';
import { Ionicons } from '@expo/vector-icons';
import { FONT_SIZE_STANDARD_LARGE } from '../resources/styles/typography';
import { TransactionDetailsScreen } from './finances/TransactionDetailsScreen';
import { BLACK, GREY_DARK, GREY_MEDIUM, NEON_TURQUOISE, ORANGE_RISK, WHITE, WHITE_DARK } from '../resources/styles/colours';

const HomeStack = createStackNavigator();
const TransferStack = createStackNavigator();
const PayStack = createStackNavigator();
const TransactionsStack = createStackNavigator();
const AccountInformationStack = createStackNavigator();
const FinancesStack = createStackNavigator();
const ImpactStack = createStackNavigator();
const DocsStack = createStackNavigator();
const GoalsStack = createStackNavigator();
const Tab = createBottomTabNavigator();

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
          fontSize: FONT_SIZE_SMALL
        }
      }}/>
      <TransferStack.Screen name="Choose account" component={ChooseAccountScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_SMALL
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
          fontSize: FONT_SIZE_SMALL
        }
      }}/>
      <PayStack.Screen name="Select recipient" component={SelectRecipientScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_SMALL
        }
      }}/>
      <PayStack.Screen name="Pay someone new" component={PaySomeoneNewScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_SMALL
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
          fontSize: FONT_SIZE_SMALL
        }
      }}/>
      <TransactionsStack.Screen name="Transaction Details" component={TransactionDetailsScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_SMALL
        },
        headerLeft: () => (
          <TouchableOpacity style={styles.backButton} onPress={() => {
            navigation.navigate('Transactions', {
              screen: 'Transactions' // this needs to be specifically stated to allow passing of params into nested navigator
            });
          }}>
            <Icon name="close" 
              style={styles.closeIcon} 
              color={GREEN_TARGETS}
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
          fontSize: FONT_SIZE_SMALL
        }
      }}/>
      <AccountInformationStack.Screen name="Transactions" component={TransactionsNavStack} options={{ headerShown: false }}/>
      <AccountInformationStack.Screen name="Direct Debits" component={DirectDebitsScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_SMALL
        }
      }}/>
      <AccountInformationStack.Screen name="Standing Orders" component={StandingOrdersScreen} options={{
        headerTitleStyle: {
          fontSize: FONT_SIZE_SMALL
        }
      }}/>
    </AccountInformationStack.Navigator>
  );
}

// Finances Screens
const FinancesNavStack = () => {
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
          fontSize: FONT_SIZE_SMALL
        }
      }}/>
      <FinancesStack.Screen name="Transfer between accounts" component={TransferNavStack} options={{ headerShown: false }}/>
      <FinancesStack.Screen name="Make a payment" component={PayNavStack} options={{ headerShown: false }}/>
      <FinancesStack.Screen name="Account Information" component={AccountInformationNavStack} options={{ headerShown: false }}/>
    </FinancesStack.Navigator>
  );
}

// Impact Screens
const ImpactNavStack = () => {
  return (
    <ImpactStack.Navigator initialRouteName="Impact">
        <ImpactStack.Screen name="Impact" component={ImpactScreen} options={{
          headerLeft: LeftHeader,
          headerRight: RightHeader,
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_LARGE
          }
        }}/>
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

const styles = StyleSheet.create({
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
