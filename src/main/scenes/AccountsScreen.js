import React, { useEffect, useState, useReducer, useCallback } from 'react';
import { RefreshControl, ActivityIndicator, StyleSheet, FlatList, Text, View, TouchableOpacity, Image, Linking } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING } from 'resources/styles/typography';
import { WHITE, SECONDARY } from 'resources/styles/colours'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAsyncStorage } from 'src/util/StorageHelper';
import { base_url, joinPath, getAccount, getBankIdsAndAccountIdsAndAccountTypesAndRoutings } from 'src/util/BanksApiUtils';
import { BLACK, GREEN_FOREST, GREEN_MINT, GREEN_TARGETS, GREY_DARK, GREY_LIGHT, GREY_MEDIUM, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import { FONT_SIZE_SMALL, FONT_SIZE_STANDARD, FONT_WEIGHT_REGULAR } from 'resources/styles/typography';
import { getLogoSourcePath, getRealBankId } from 'src/util/AccountUtils';
import { accountsReducer, initialState } from 'src/scenes/finances/reducers/AccountsReducer.js';
import { createBankAccess, getBankAccesses, refreshBankAccess } from '../util/BanksApiUtils';

const useMount = func => useEffect(() => func(), []);

const useInitialURL = () => {
  const [url, setUrl] = useState(null);
  const [processing, setProcessing] = useState(true);

  useMount(() => {
    const getUrlAsync = async () => {
      // Get the deep link used to open the app
      const initialUrl = await Linking.getInitialURL();
      // The setTimeout is just for testing purpose
      setTimeout(() => {
        setUrl(initialUrl);
        setProcessing(false);
      }, 1000);
    };
    getUrlAsync();
  });
  return { url, processing };
};

export function AccountsScreen({ navigation }) {
  const [state, dispatch] = useReducer(accountsReducer, initialState);
  const { url: initialUrl, processing } = useInitialURL();
  const [bankAccesses, setBankAccesses] = useState([])

  const onRefresh = useCallback(() => {
    dispatch({ type: 'REFRESH' }); // sets refreshing to true
    getAsyncStorage('userToken')
    .then((userAccess) => {
      // for every bankAccess we want to refresh
      const promises = []; // to store all returned promises
      console.log(`trying to refresh ${state.bankAccesses.length} bankAccesses`);
      state.bankAccesses.map((bankAccess) => bankAccess.bankAccessId).forEach(function(bankAccessId) {
        const response = refreshBankAccess(userAccess, bankAccessId)
        promises.push(response);
      });
      Promise.all(promises).then((responses) => { // Promise.all() to collect results in order
        // only when all promises have been collected this is executed
        responses.forEach((response) => {
          if (response.status == 201) {
            console.log('Refreshed the bank access');
          } else {
            console.log('Could not refresh the bank access');
          }
        });
        console.log('Reloading accounts');
        retrieveAccounts()
      });
    });
  }, []);

  const retrieveAccounts = () => {
    getAsyncStorage('userToken')
    .then((userAccess) => {
      getBankAccesses(userAccess)
      .then((response) => {
        const accesses = []
        Object.keys(response).forEach(function(bankAccessId) {
          // accounts[bankAccessId] is the bank access object
          response[bankAccessId]['bankprodukte'].forEach(function(bankProduct) {
            bankProduct['bankAccessId'] = bankAccessId;
            accesses.push(bankProduct);
          })
        });
        dispatch({ type: 'LOAD_ACCESSES', listOfAccesses: accesses }); // sets loading to false and sets accounts
        setBankAccesses(accesses);
      })
    });
  }

  useEffect(() => {
    // Subscribe for the focus listener to refresh the array of accounts whenever the screen is loaded
    const unsubscribe = navigation.addListener('focus', () => {
      retrieveAccounts()
    });
    return unsubscribe;
  }, [navigation]);

  const addAccount = () => {
    getAsyncStorage('userToken')
    .then((userTokenFromStorage) => {
      createBankAccess(userTokenFromStorage)
      .then((response) => {
        const location = response.headers.get('Location')
        if (location == null) {
          console.log('Could not create bank access URL.')
        } else {
          const redirectURL = location + `&callbackUrl=${initialUrl}`
          Linking.openURL(redirectURL);
        }
      });
    });
  }

  // const [isAddButtonVisible, setAddButtonVisible] = useState(true);
  // const handleScroll = (nativeEvent) => {
  //   if (isCloseToBottom(nativeEvent)) {
  //     setAddButtonVisible(false);
  //   }
  // }
  // const handleNoScroll = () => setAddButtonVisible(true);
  // const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
  //   const paddingToBottom = 20;
  //   return layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom;
  // };

  return (
    <View style={styles.container}>
      {state.isLoading ? <ActivityIndicator/> : (
        <FlatList 
          style={styles.accountsListContainer}
          data={state.bankAccesses}
          keyExtractor={(item, index) => `list-item-${index}`}
          // onScroll={({nativeEvent}) => handleScroll(nativeEvent)} // hide button to add account if we are at the bottom of screen
          // onScrollEndDrag={handleNoScroll} // show button to add account
          refreshControl={
            <RefreshControl
              refreshing={state.isRefreshing}
              onRefresh={onRefresh}
            />
          }
          renderItem={({item}) => 
            <View style={styles.accountContainer}>
              <TouchableOpacity onPress={() => {
                navigation.navigate('Account Information', { 
                  screen: 'Account Information', // this needs to be specifically stated to allow passing of params into nested navigator
                  params: {
                    fromAccount: item
                  }
                })}}>
                <View style={styles.accountContainerTop}>
                  <Image
                  style={styles.bankLogo}
                  source={getLogoSourcePath(item.kreditinstitut, false)}
                  />
                  <View style={styles.labelAndBankIdContainer}>
                    <Text style={styles.accountContainerTopText}>{item.bezeichnung}</Text>
                  </View>
                </View>
                <View style={styles.accountContainerMiddle}>
                  <Text style={styles.accountContainerMiddleText}>{item.kategorie}</Text>
                  <Text style={styles.accountContainerMiddleText}>{item.saldo} ({item.waehrung})</Text>
                </View>
              </TouchableOpacity>
              <View style={styles.accountContainerBottom}>
                <TouchableOpacity style={styles.payTransferButton} onPress={() =>
                  navigation.navigate('Make a payment', { 
                    screen: 'Make a payment', // this needs to be specifically stated to allow passing of params into nested navigator
                    params: {
                      fromAccount: item
                    }
                  })}>
                  <Text style={styles.payTransferButtonText}>PAY</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.payTransferButton} onPress={() => 
                  navigation.navigate('Transfer between accounts', { 
                    screen: 'Transfer between accounts', // this needs to be specifically stated to allow passing of params into nested navigator
                    params: {
                      accountsList: state.accounts,
                      fromAccount: item
                    }
                  })}>
                  <Text style={styles.payTransferButtonText}>TRANSFER</Text>
                </TouchableOpacity>
              </View>
            </View>
          }
        />
      )}
      {/* {isAddButtonVisible && ( */}
      <View style={styles.addAccountContainer}>
        <TouchableOpacity style={styles.addAccountButton} onPress={() => 
          addAccount()
        }>
          <Text style={styles.addAccountButtonText}>Add Account</Text>
        </TouchableOpacity>
      </View>
      {/* )} */}
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
      backgroundColor: GREY_EXTRA_LIGHT,
      flex: 1,
      alignItems: 'center'
    },
    accountsListContainer: {
      width: '100%',
      paddingBottom: '20%'
    },
    accountContainer: {
      alignSelf: 'center',
      width: '97%',
      marginVertical: '1%',
      borderColor: GREY_DARK,
      borderWidth: 1,
    },
    accountContainerTop: {
      flexDirection: 'row',
      backgroundColor: WHITE,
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
    accountContainerMiddle: {
      backgroundColor: WHITE,
      alignItems: 'flex-start',
      padding: '1%',
    },
    accountContainerBottom: {
      backgroundColor: WHITE,
      flexDirection: 'row',
    },
    addAccountContainer: {
      width: '100%',
      position:'absolute',
      bottom: 0,
      alignItems: 'center',
      justifyContent: 'center'
    },
    addAccountButton: {
      width: '85%',
      padding: '1.5%',
      backgroundColor: GREEN_TARGETS,
      borderRadius: 20,
      marginBottom: '1%'
    },
    addAccountButtonText: {
      color: WHITE,
      textAlign: 'center',
      fontSize: FONT_SIZE_HEADING
    },
    payTransferButton: {
      flex: 1,
      padding: '2%',
      backgroundColor: WHITE,
      borderColor: GREY_MEDIUM,
      borderWidth: 1,
      borderBottomWidth: 0
    },
    payTransferButtonText: {
      color: GREY_DARK,
      textAlign: 'center',
    },
    accountContainerTopText: {
      color: GREY_DARK
    },
    accountContainerMiddleText: {
      fontSize: FONT_SIZE_SMALL,
      color: GREY_DARK
    }
});