import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {AddAccountScreen} from 'src/scenes/finances/AddAccountScreen.js';
import {LeftHeader, RightHeader, MiddleHeader} from 'sections/Headers.js';
import {
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_STANDARD_SMALL,
  FONT_WEIGHT_REGULAR,
} from '../../../resources/styles/typography';
import {AccountsScreen} from '../AccountsScreen';
import {TransferNavStack} from './TransferNavStack';
import {PayNavStack} from './PayNavStack';
import {AccountInformationNavStack} from './AccountInformationNavStack';
import {DepotInformationNavStack} from './DepotInformationNavStack';
import {CardInformationNavStack} from './CardInformationNavStack';
import {useTranslation} from 'react-i18next';
import {FinanceLoadingScreen} from '../FinanceLoadingScreen';
import {FONT_FAMILY_NETTO_PRO} from '../../../resources/styles/fontfamily';
import {FinanceTabNavStack} from './FinanceTabNavStack';
import {LeftHeaderBackIcon} from '../../../sections/Headers';
import AddAccount from '../AddAccount';
import InvestmentDetails from '../InvestmentDetails';
import {TransactionsNavStack} from './TransactionsNavStack';
import {StandingOrdersScreen} from '../StandingOrdersScreen';
import {AccountInformationScreen} from '../AccountInformationScreen';
import {DirectDebitsScreen} from 'src/scenes/finances/DirectDebitsScreen.js';
import TransactionDetail from '../TransactionDetail';
import {PaymentNavStack} from './PaymentNavStack';

const FinancesStack = createStackNavigator();

// Finances Screens
export const FinancesNavStack = ({route}) => {
  const navigation = useNavigation();
  const {t} = useTranslation();
  console.log('route.name', route.name);
  return (
    <FinancesStack.Navigator
      initialRouteName={t('Finances.Screens.FinanceLoadingScreen')}
      screenOptions={{
        headerLeft: LeftHeader,
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_LARGE,
        },
        headerStyle: {
          elevation: 0,
          shadowOpacity: 0,
        },
        // headerTitle: () => <MiddleHeader name={t(`${route.name}.header`)} />,
      }}>
      <FinancesStack.Screen
        name={t('Finances.Screens.FinanceLoadingScreen')}
        component={FinanceLoadingScreen}
        options={{
          headerShown: false,
          headerTitleStyle: styles.headerStyle,
        }}
      />
      <FinancesStack.Screen
        name={'FinanceTabNavStack'}
        component={FinanceTabNavStack}
        options={{
          // headerShown: false,
          headerTitleStyle: styles.headerStyle,
          headerTitle: t('Finances.Screens.Finances'),
        }}
      />
      <FinancesStack.Screen
        name="Finances1"
        component={AccountsScreen}
        /* options={{
          style: {
            backgroundColor: "#CE4418",
            paddingBottom: 3,
          },
          
        }}*/
      />
      <FinancesStack.Screen
        name="Add Account"
        component={AddAccount}
        options={{
          headerLeft: props => (
            <LeftHeaderBackIcon
              {...props}
              showDrawer={true}
              navigation={navigation}
              navigationScreen="FinanceTabNavStack"
            />
          ),
          headerRight: RightHeader,
          headerTitleStyle: styles.headerStyle,
        }}
      />
      <FinancesStack.Screen
        name="Investment Details"
        component={InvestmentDetails}
        options={{
          headerLeft: props => (
            <LeftHeaderBackIcon
              {...props}
              showDrawer={true}
              navigation={navigation}
              navigationScreen="FinanceTabNavStack"
            />
          ),
          headerRight: RightHeader,
          headerTitleStyle: styles.headerStyle,
          headerTitle: t('Finances.InvestmentDetails'),
        }}
      />
      <FinancesStack.Screen
        name="Transfer between accounts"
        component={TransferNavStack}
        options={{headerShown: false}}
      />
      <FinancesStack.Screen
        name="Make a payment"
        component={PayNavStack}
        options={{headerShown: false}}
      />
      <FinancesStack.Screen
        name="Select Recipients"
        component={PaymentNavStack}
        options={{headerShown: false}}
      />
      <FinancesStack.Screen
        name="Account Information1"
        component={AccountInformationNavStack}
        options={{headerShown: false}}
      />
      <FinancesStack.Screen
        name="Account Information"
        component={AccountInformationScreen}
        options={{
          headerShown: true,
          headerTitle: t('Finances.Screens.AccountInformation'),
          headerLeft: props => (
            <LeftHeaderBackIcon
              {...props}
              showDrawer={true}
              navigation={navigation}
              navigationScreen="FinanceTabNavStack"
            />
          ),
          headerRight: RightHeader,
          headerTitleStyle: styles.headerStyle,
        }}
      />
      {/* <FinancesStack.Screen
        name="Transactions"
        component={TransactionsNavStack}
        options={{
          headerShown: false,
        }}
      /> */}
      <FinancesStack.Screen
        name="Transaction Detail"
        component={TransactionDetail}
        options={{
          headerLeft: props => (
            <LeftHeaderBackIcon
              {...props}
              showDrawer={true}
              navigation={navigation}
              navigationScreen="FinanceTabNavStack"
            />
          ),
          headerRight: RightHeader,
          headerTitleStyle: styles.headerStyle,
          headerTitle: t('Finances.Screens.TransactionDetails'),
        }}
      />
      <FinancesStack.Screen
        name="Direct Debits"
        component={DirectDebitsScreen}
        options={{
          headerLeft: props => (
            <LeftHeaderBackIcon
              {...props}
              showDrawer={true}
              navigation={navigation}
              navigationScreen="FinanceTabNavStack"
            />
          ),
          headerRight: RightHeader,
          headerTitleStyle: styles.headerStyle,
        }}
      />
      <FinancesStack.Screen
        name="Standing Orders"
        component={StandingOrdersScreen}
        options={{
          headerLeft: props => (
            <LeftHeaderBackIcon
              {...props}
              showDrawer={true}
              navigation={navigation}
              navigationScreen="FinanceTabNavStack"
            />
          ),
          headerRight: RightHeader,
          headerTitleStyle: styles.headerStyle,
        }}
      />
      <FinancesStack.Screen
        name="Depot Information"
        component={DepotInformationNavStack}
        options={{headerShown: false}}
      />
      <FinancesStack.Screen
        name="Card Information"
        component={CardInformationNavStack}
        options={{headerShown: false}}
      />
    </FinancesStack.Navigator>
  );
};

const styles = {
  headerStyle: {
    fontSize: FONT_SIZE_STANDARD_SMALL,
    fontWeight: FONT_WEIGHT_REGULAR,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  },
};
