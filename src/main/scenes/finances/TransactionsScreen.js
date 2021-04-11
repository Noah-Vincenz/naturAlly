import React, { useEffect, useState, useReducer } from 'react';
import { ActivityIndicator, StyleSheet, SectionList, Text, TextInput, View, TouchableOpacity, Image, Icon } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR, FONT_SIZE_STANDARD, FONT_SIZE_SMALL, FONT_SIZE_STANDARD_SMALL } from 'resources/styles/typography';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAsyncStorage } from '../../util/StorageHelper';
import { base_url, joinPath, getTransactions, queryTurnovers } from '../../util/BanksApiUtils';
import { getLogoSourcePath, getRealBankName, getRealBankId } from '../../util/AccountUtils';
import { GREY_LIGHT, WHITE, SECONDARY } from 'resources/styles/colours';
import { BLACK, GREY_DARK, GREY_EXTRA_LIGHT, GREY_MEDIUM, RED_STANDARD, GREEN_STANDARD } from '../../resources/styles/colours';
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
        console.log(transactionsReturned);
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
      {isLoading ? <ActivityIndicator/> : (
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
                  screen: 'Transaction Details', // this needs to be specifically stated to allow passing of params into nested navigator
                  params: {
                    transaction: item
                  }
                })}}>
              <Text style={[styles.descriptionDetail, styles.detailsText]}>
                {item.gegenkontoInhaber}
              </Text>
              {item.betrag > 0 ? (
                <Text style={[styles.detailsText, styles.amountDetailGreen]}>
                +{item.betrag.toFixed(2)}€
                </Text>
              ) : (
                <Text style={[styles.detailsText, styles.amountDetailRed]}>
                {item.betrag.toFixed(2)}€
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

const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      backgroundColor: GREY_EXTRA_LIGHT
    },
    transactionsContainer: {
      width: '100%',
    },
    headerText: {
    },
    headerContainer: {
      flexDirection: 'row',
      width: '100%',
      marginTop: '2%',
      paddingHorizontal: '1%',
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
      borderColor: GREY_MEDIUM,
      borderWidth: 1,
      borderTopWidth: 0.5,
      borderBottomWidth: 0.5,
      backgroundColor: WHITE,
      padding: '1%',
      paddingVertical: '3%',
    },
    detailsText: {
      color: GREY_DARK,
      fontSize: FONT_SIZE_STANDARD_SMALL
    },
    descriptionDetail: {
      flex: 2.5,
      textAlign: 'left',
    },
    amountDetailRed: {
      flex: 1,
      textAlign: 'right',
      color: RED_STANDARD
    },
    amountDetailGreen: {
      flex: 1,
      textAlign: 'right',
      color: GREEN_STANDARD,
    },
});