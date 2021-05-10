import React, { useEffect, useState, useReducer } from 'react';
import { ActivityIndicator, StyleSheet, FlatList, Text, TextInput, View, TouchableOpacity, Image } from 'react-native';
import { Icon } from 'react-native-elements';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR, FONT_SIZE_STANDARD, FONT_SIZE_SMALL } from 'resources/styles/typography';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAsyncStorage } from '../../util/StorageHelper';
import { base_url, joinPath } from '../../util/BanksApiUtils';
import { getLogoSourcePath, getRealBankName, getRealBankId } from '../../util/AccountUtils';
import { GREY_LIGHT, WHITE, SECONDARY } from 'resources/styles/colours';
import { BLACK, GREY_DARK, GREY_MEDIUM, GREY_EXTRA_LIGHT, GREY_EXTRA_DARK, WHITE_DARK } from '../../resources/styles/colours';

export function AccountInformationScreen({ route, navigation }) {
  const { fromAccount } = route.params;
  return (
    <View style={styles.container}>
      <View style={styles.accountContainer}>
        <View style={styles.accountContainerTop}>
          <Image
          style={styles.bankLogo}
          source={getLogoSourcePath(fromAccount.kreditinstitut, false)}
          />
          <View style={styles.labelAndBankIdContainer}>
            <Text style={styles.accountContainerTopText}>{fromAccount.bezeichnung.trim()}</Text>
          </View>
        </View>
        <View style={styles.schemesContainer}>
          <Text style={styles.schemesContainerText}>IBAN - {fromAccount.iban}</Text>
          <Text style={styles.schemesContainerText}>BIC - {fromAccount.bic}</Text>
        </View>
        <View style={styles.accountContainerMiddle}>
          <Text style={styles.accountContainerMiddleText}>{fromAccount.kategorie}</Text>
          <Text style={styles.accountContainerMiddleText}>{fromAccount.saldo} ({fromAccount.waehrung})</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.buttonContainer} onPress={() => { 
        navigation.navigate('Transactions', { 
          screen: 'Transactions', // this needs to be specifically stated to allow passing of params into nested navigator
          params: {
            fromAccount: fromAccount
          }
        })
      }}>
        <Text style={styles.buttonText}>Transactions</Text>
        <View style={styles.buttonIcon}>
            <Icon
              name='keyboard-arrow-right'
              color={WHITE_DARK}
              size={35}
            />
        </View>
      </TouchableOpacity>
      <TouchableOpacity style={styles.buttonContainer} onPress={() => { 
        navigation.navigate('Standing Orders', {
          fromAccount: fromAccount
        });
      }}>
        <Text style={styles.buttonText}>Standing Orders</Text>
        <View style={styles.buttonIcon}>
            <Icon
            name='keyboard-arrow-right'
            color={WHITE_DARK}
            size={35}
            />
        </View>
      </TouchableOpacity>
      <TouchableOpacity style={styles.buttonContainer} onPress={() => { 
        navigation.navigate('Direct Debits', {
          fromAccount: fromAccount
        });
      }}>
        <Text style={styles.buttonText}>Direct Debits</Text>
        <View style={styles.buttonIcon}>
            <Icon
            name='keyboard-arrow-right'
            color={WHITE_DARK}
            size={35}
            />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
    },
    accountsContainer: {
      width: '100%',
    },
    accountContainer: {
      alignSelf: 'center',
      width: '97%',
      marginVertical: '1%',
      backgroundColor: GREY_EXTRA_DARK,
    },
    accountContainerTop: {
      flexDirection: 'row',
      padding: '2%',
    },
    bankLogo: {
      flex: 1,
      width: null,
      height: null,
      resizeMode: 'contain',
      marginRight: '1%'
    },
    labelAndBankIdContainer: {
      flex: 10
    },
    schemesContainer: {
      alignItems: 'flex-start',
      padding: '1%',
      marginBottom: '2%'
    },
    schemesContainerText: {
      fontSize: FONT_SIZE_SMALL,
      color: GREY_MEDIUM
    },
    accountContainerMiddle: {
      alignItems: 'flex-start',
      padding: '1%',
    },
    accountContainerTopText: {
      color: GREY_EXTRA_LIGHT
    },
    accountContainerMiddleText: {
      fontSize: FONT_SIZE_SMALL,
      color: GREY_MEDIUM
    },
    buttonContainer: {
      backgroundColor: GREY_EXTRA_DARK,
      alignSelf: 'center',
      width: '100%',
      margin: '0.5%',
      borderColor: GREY_DARK,
      borderBottomWidth: 0.5,
      borderTopWidth: 0.5,
      paddingVertical: '4%',
      paddingLeft: '2%',
      flexDirection: 'row'
    },
    buttonText: {
    },
    buttonIcon: {
      alignSelf: 'center',
      position: 'absolute',
      right: 0
    },
});