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
import { createBankAccess, getBankAccesses, refreshBankAccess, renewUserConsent, deleteAllBankAccesses, getProviders, triggerPayment, getBankProduct } from '../util/BanksApiUtils';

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

  // TODO: check if any of these contain relation "rel": "start_sca", if so, display refresh button and once pressed
  // redirect to "href" url and append callback url
  const onRefreshControlPulled = useCallback(() => {
    dispatch({ type: 'REFRESH' }) // sets refreshing to true
    retrieveAccounts()
  }, []);

  const forceRefreshFromBank = (bankAccessId) => {
    console.log("Force refreshing access from bank")
    getAsyncStorage('userToken')
    .then((userAccess) => {
      refreshBankAccess(userAccess, bankAccessId)
      .then((response) => {
        if (response.status == 201) {
          console.log('Refreshed the bank access');
        } else {
          console.log('Could not refresh the bank access');
        }
      });
    });
  }

  const renewConsent = (href) => {
    console.log("Renewing user consent for bank")
    getAsyncStorage('userToken')
    .then((userAccess) => {
      renewUserConsent(userAccess, href)
      .then((response) => {
        const location = response.headers.get('Location')
        if (location == null) {
          console.log('Could not create consent renewal URL.')
        } else {
          const redirectURL = location + `&callbackUrl=${initialUrl}`
          Linking.openURL(redirectURL);
        }
      });
    });
  }

  const retrieveAccounts = () => {
    console.log("Retrieving bank accesses")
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
            console.log(bankProduct)
          })
        });
        dispatch({ type: 'LOAD_ACCESSES', listOfAccesses: accesses }); // sets loading to false and sets accounts
      });
    });
  }

  const pay = (url) => {
    getAsyncStorage('userToken')
    .then((userTokenFromStorage) => {
      triggerPayment(userTokenFromStorage, url)
      .then((response) => {
        const location = response.headers.get('Location')
        if (location == null) {
          console.log('Could not create payment URL.')
        } else {
          const redirectURL = location + `&callbackUrl=${initialUrl}`
          Linking.openURL(redirectURL);
        }
      });
    });
  }

  useEffect(() => {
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

  return (
    <View style={styles.container}>
      {state.isLoading ? <ActivityIndicator/> : (
        <FlatList 
          style={styles.accountsListContainer}
          data={state.bankAccesses}
          keyExtractor={(item, index) => `list-item-${index}`}
          refreshControl={
            <RefreshControl
              refreshing={state.isRefreshing}
              value={state.bankAccesses}
              onRefresh={onRefreshControlPulled}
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
                  {item.relations.filter(relation => relation.rel == "start_sca").length != 0 ? (
                    <TouchableOpacity style={styles.refreshButton} onPress={() => 
                      renewConsent(item.relations.filter(relation => relation.rel == "start_sca")[0].href)
                    }>
                      <Image
                        source={require('resources/img/refresh.png')}
                        style={styles.refreshButtonImg}
                      />
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity style={styles.refreshButton} onPress={() => forceRefreshFromBank(item.bankAccessId)}>
                      <Image
                        source={require('resources/img/refresh.png')}
                        style={styles.refreshButtonImg}
                      />
                    </TouchableOpacity>
                  )}
                </View>
                <View style={styles.accountContainerMiddle}>
                  <Text style={styles.accountContainerMiddleText}>{item.kategorie}</Text>
                  <Text style={styles.accountContainerMiddleText}>{item.saldo} ({item.waehrung})</Text>
                </View>
              </TouchableOpacity>
              <View style={styles.accountContainerBottom}>
                <TouchableOpacity style={styles.payTransferButton} onPress={() => {
                  const url = item.relations.filter(relation => relation.rel == "start_ueberweisung")
                  if (url.length == 0) console.log("Transfers from this account are not supported")
                  else pay(url[0].href)
                  // navigation.navigate('Make a payment', { 
                  //   screen: 'Make a payment', // this needs to be specifically stated to allow passing of params into nested navigator
                  //   params: {
                  //     fromAccount: item
                  //   }
                  // })}>
                }}>
                  <Text style={styles.payTransferButtonText}>PAY</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.payTransferButton} onPress={() => 
                  navigation.navigate('Transfer between accounts', { 
                    screen: 'Transfer between accounts', // this needs to be specifically stated to allow passing of params into nested navigator
                    params: {
                      accountsList: state.bankAccesses,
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
      <View style={styles.addAccountContainer}>
        <TouchableOpacity style={styles.addAccountButton} onPress={() => 
          addAccount()
        }>
          <Text style={styles.addAccountButtonText}>Add Account</Text>
        </TouchableOpacity>
      </View>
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
    refreshButton: {
      flex: 1
    },
    refreshButtonImg: {
      flex: 1,
      width: null,
      height: null,
      resizeMode: 'contain',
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
      alignItems: 'center',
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