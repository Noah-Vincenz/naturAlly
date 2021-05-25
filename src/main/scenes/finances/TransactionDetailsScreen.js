import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FONT_SIZE_SMALL } from 'resources/styles/typography';
import { GREY_MEDIUM } from '../../resources/styles/colours';
import Moment from 'moment';

export function TransactionDetailsScreen({ route, navigation }) {
  const { transaction } = route.params;
  
  return (
    <View style={styles.container}>
      <View style={styles.transactionContainer}>
        <Text style={styles.subHeader}>Recipient</Text>
        <Text style={styles.fieldText}>{transaction.gegenkontoInhaber}</Text>
        <Text style={styles.fieldText}>{transaction.gegenkontoIban}</Text>
        <Text style={styles.subHeader}>Amount</Text>
        {transaction.betrag > 0 ? (
          <Text style={styles.fieldText}>
            +{transaction.betrag.toFixed(2)}€
          </Text>
        ) : (
          <Text style={styles.fieldText}>
            {transaction.betrag.toFixed(2)}€
          </Text>
        )}
        <Text style={styles.subHeader}>Reference</Text>
        <Text style={styles.fieldText}>{transaction.verwendungszweck}</Text>
        <Text style={styles.subHeader}>Category</Text>
        <Text style={styles.fieldText}>{transaction.tags[0].displayName}</Text>
        <Text style={styles.subHeader}>Date posted</Text>
        <Text style={styles.fieldText}>{Moment(transaction.wertstellungsdatum).format('DD MMM YYYY').toString()}</Text>
        <Text style={styles.subHeader}>Transaction date</Text>
        <Text style={styles.fieldText}>{Moment(transaction.buchungsdatum).format('DD MMM YYYY').toString()}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
    },
    transactionContainer: {
      width: '100%',
      paddingHorizontal: '1%'
    },
    subHeader: {
      marginTop: '3%'
    },
    fieldText: {
      color: GREY_MEDIUM,
      fontSize: FONT_SIZE_SMALL
    }
});