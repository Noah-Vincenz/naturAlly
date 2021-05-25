import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Icon } from 'react-native-elements'
import { createStackNavigator } from '@react-navigation/stack';
import { FONT_SIZE_STANDARD_SMALL } from 'resources/styles/typography';
import { TransactionDetailsScreen } from 'src/scenes/finances/TransactionDetailsScreen';
import { TransactionsScreen } from 'src/scenes/finances/TransactionsScreen';
import { ORANGE_RISK } from '../../../resources/styles/colours';

const TransactionsStack = createStackNavigator();

// Finances Screen
export const TransactionsNavStack = ({ navigation }) => {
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

const styles = StyleSheet.create({
  backButton: {
    height: '100%',
    justifyContent: 'center',
    backgroundColor: 'transparent'
  },
  closeIcon: {
    paddingLeft: '15%',
  }
})