import React, { useEffect, useState, useReducer } from 'react';
import { ActivityIndicator, StyleSheet, SectionList, Text, TextInput, View, TouchableOpacity, Image, Icon } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR, FONT_SIZE_STANDARD, FONT_SIZE_SMALL, FONT_SIZE_STANDARD_SMALL } from 'resources/styles/typography';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAsyncStorage } from '../../util/StorageHelper';
import { base_url, joinPath, getTransactions, queryTurnovers } from '../../util/BanksApiUtils';
import { getLogoSourcePath, getRealBankName, getRealBankId } from '../../util/AccountUtils';
import { GREY_LIGHT, WHITE, SECONDARY } from 'resources/styles/colours';
import { BLACK, GREY_DARK, GREY_EXTRA_LIGHT, GREY_MEDIUM, GREEN_DARK, RED_DARK, GREY_EXTRA_DARK, DARK_BACKGROUND } from '../../resources/styles/colours';
import Moment from 'moment';

export function TransactionsScreen({ route, navigation }) {
  const { fromAccount } = route.params;
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setLoading] = useState(true);
  
  useEffect(() => {
    getAsyncStorage('userToken')
    .then((userAccess) => {
      queryTurnovers(fromAccount.bankAccessId, fromAccount.id, userAccess)
      .then((transactionsReturned) => {
        const groupedTxs = transactionsReturned.reduce((transactionsReturned, elem) => {   
          const titles = transactionsReturned.map(item => item.title);
          const elemDate = Moment(elem.buchungsdatum).format('DD MMM YYYY').toString(); 
          if (titles.includes(elemDate)) {
            transactionsReturned.filter(item => item.title == elemDate)[0].data.push(elem);
          } else {
            transactionsReturned.push({
              title: elemDate, 
              data: [elem]
            });
          }
          return transactionsReturned;
        }, []);
        setTransactions(groupedTxs)
        setLoading(false);
      });
    })
    .catch((error) => console.error(error))
  }, []);

  return (
    <View style={styles.container}>
      {isLoading ? <ActivityIndicator size='large' style={styles.activityIndicator}/> : (
        <SectionList 
          style={styles.transactionsContainer}
          sections={transactions}
          keyExtractor={(item, index) => item + index}
          renderSectionHeader={({section : { title }}) => (
            <View style={styles.headerContainer}>
              <Text style={[styles.dateHeader, styles.headerText]}>{title}</Text>
              <Text style={[styles.amountHeader, styles.headerText]}>Amount</Text>
            </View>
          )}
          renderItem={({item}) => (
            <TouchableOpacity style={styles.detailsContainer} onPress={() => {
                navigation.navigate('Transaction Details', {
                  transaction: item
                });
            }}>
              <Text style={[styles.descriptionDetail, styles.detailsText]}>
                {item.gegenkontoInhaber}
              </Text>
              {item.betrag > 0 ? (
                <Text style={[styles.detailsText, styles.amountDetailGreen]}>
                +{formatAmount(item.betrag.toFixed(2))}€
                </Text>
              ) : (
                <Text style={[styles.detailsText, styles.amountDetailRed]}>
                {formatAmount(item.betrag.toFixed(2))}€
                </Text>
              )}
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

function getCurrencySymbol(currency) {
  switch (currency) {
    case 'EUR':
      return '€';
    case 'GBP':
      return '£';
    case 'USD':
      return '$';
    case 'CHF':
      return 'CHf';
  }
}

// .toLocaleString("en-US") doesnt work because this will remove our 2 trailing decimal places
function formatAmount(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
    },
    activityIndicator: {
      marginTop: '5%'
    },
    transactionsContainer: {
      width: '100%',
    },
    headerText: {
      color: GREY_LIGHT,
      fontSize: FONT_SIZE_SMALL
    },
    headerContainer: {
      flexDirection: 'row',
      width: '100%',
      padding: '2%',
      borderColor: GREY_DARK,
      borderBottomWidth: 0.5,
      backgroundColor: DARK_BACKGROUND
    },
    dateHeader: {
      flex: 1.3,
      textAlign: 'left',
    },
    amountHeader: {
      flex: 1,
      textAlign: 'right',
    },
    detailsContainer: {
      flexDirection: 'row',
      borderColor: GREY_DARK,
      borderBottomWidth: 0.5,
      backgroundColor: GREY_EXTRA_DARK,
      padding: '1%',
      paddingVertical: '3%',
    },
    detailsText: {
      color: GREY_MEDIUM,
      fontSize: FONT_SIZE_SMALL
    },
    descriptionDetail: {
      flex: 2.5,
      textAlign: 'left',
    },
    amountDetailRed: {
      flex: 1,
      textAlign: 'right',
      color: RED_DARK
    },
    amountDetailGreen: {
      flex: 1,
      textAlign: 'right',
      color: GREEN_DARK,
    },
});