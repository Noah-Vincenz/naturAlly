import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {SelectRecipientScreen} from 'src/scenes/finances/SelectRecipientScreen.js';
import {PaySomeoneNewScreen} from 'src/scenes/finances/PaySomeoneNewScreen.js';
import {PayScreen} from 'src/scenes/finances/PayScreen.js';
import {FONT_SIZE_STANDARD_SMALL} from 'resources/styles/typography';
import SelectRecipient from '../SelectRecipient';
import {LeftHeaderBackIcon, RightHeader} from '../../../sections/Headers';
import {FONT_WEIGHT_REGULAR} from '../../../resources/styles/typography';
import {FONT_FAMILY_NETTO_PRO} from '../../../resources/styles/fontfamily';
import PaySomeoneNew from '../PaySomeoneNew';
import MakePayment from '../MakePayment';
import { useTranslation } from 'react-i18next';

const PayStack = createStackNavigator();

// Finances Screen
export const PaymentNavStack = ({navigation}) => {
  const {t} = useTranslation();
  return (
    <PayStack.Navigator initialRouteName="Select Recipient">
      <PayStack.Screen
        name="Select Recipient"
        component={SelectRecipient}
        options={{
          headerLeft: props => (
            <LeftHeaderBackIcon
              {...props}
              showDrawer={true}
              navigation={navigation}
              //   navigationScreen="FinanceTabNavStack"
            />
          ),
          headerRight: RightHeader,
          headerTitleStyle: styles.headerStyle,
          headerTitle: t('Finances.Screens.SelectRecipient'),
        }}
      />
      <PayStack.Screen
        name="Pay Someone New"
        component={PaySomeoneNew}
        options={{
          headerLeft: props => (
            <LeftHeaderBackIcon
              {...props}
              showDrawer={true}
              navigation={navigation}
              //   navigationScreen="FinanceTabNavStack"
            />
          ),
          headerRight: RightHeader,
          headerTitleStyle: styles.headerStyle,
          headerTitle: t('Finances.Screens.PaySomeoneNew'),
        }}
      />
      <PayStack.Screen
        name="Make payment"
        component={MakePayment}
        options={{
          headerLeft: props => (
            <LeftHeaderBackIcon
              {...props}
              showDrawer={true}
              navigation={navigation}
              //   navigationScreen="FinanceTabNavStack"
            />
          ),
          headerRight: RightHeader,
          headerTitleStyle: styles.headerStyle,
          headerTitle: t('Finances.Screens.MakePayment'),
        }}
      />
    </PayStack.Navigator>
  );
};

const styles = {
  headerStyle: {
    fontSize: FONT_SIZE_STANDARD_SMALL,
    fontWeight: FONT_WEIGHT_REGULAR,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  },
};
