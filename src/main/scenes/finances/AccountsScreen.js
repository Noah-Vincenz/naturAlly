import React, {useEffect, useState, useReducer, useCallback} from 'react';
import {Icon} from 'react-native-elements';
import {
  RefreshControl,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  FlatList,
  Text,
  View,
  TouchableOpacity,
  Image,
  Linking,
  LogBox,
} from 'react-native';
import {FONT_WEIGHT_BOLD, FONT_SIZE_HEADING} from 'resources/styles/typography';
import {WHITE, SECONDARY} from 'resources/styles/colours';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getAsyncStorage} from 'src/util/StorageHelper';
import {
  base_url,
  joinPath,
  getAccount,
  getBankIdsAndAccountIdsAndAccountTypesAndRoutings,
} from 'src/util/BanksApiUtils';
import {
  BLACK,
  WHITE_DARK,
  GREY_EXTRA_DARK,
  GREEN_FINANCES,
  GREY_DARK,
  GREY_LIGHT,
  GREY_MEDIUM,
  GREY_EXTRA_LIGHT,
} from 'resources/styles/colours';
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_STANDARD,
  FONT_WEIGHT_REGULAR,
} from 'resources/styles/typography';
import {getLogoSourcePath, getRealBankId} from 'src/util/AccountUtils';
import {
  accountsReducer,
  initialState,
} from 'src/scenes/finances/reducers/AccountsReducer.js';
import {
  createBankAccess,
  getBankAccesses,
  refreshBankAccess,
  renewUserConsent,
  deleteAllBankAccesses,
  getProviders,
  triggerPayment,
  getBankProduct,
} from '../../util/BanksApiUtils';
import {Pressable} from 'react-native';
import Accordion from 'react-native-collapsible/Accordion';
import {FONT_SIZE_STANDARD_LARGE} from '../../resources/styles/typography';
import {DARK_BACKGROUND} from '../../resources/styles/colours';
import {formatAmount} from '../../util/HelperFunctions';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';

// need to find way to not use FlatList inside ScrollView (if possible)
LogBox.ignoreLogs([
  'VirtualizedLists should never be nested inside plain ScrollViews with the same orientation - use another VirtualizedList-backed container instead.',
]);

// for redirect
const useMount = func => useEffect(() => func(), []);
// for redirect also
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
  return {url, processing};
};

export function AccountsScreen({navigation}) {
  const [state, dispatch] = useReducer(accountsReducer, initialState);
  const {url: initialUrl, processing} = useInitialURL();
  const [activeSections, setActiveSections] = useState([]);
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);

  // functions
  const onRefreshControlPulled = useCallback(() => {
    dispatch({type: 'REFRESH'}); // sets refreshing to true
    retrieveAccounts();
  }, []);

  const forceRefreshFromBank = bankAccessId => {
    console.log('Force refreshing access from bank');
    getAsyncStorage('User_data').then(userAccess => {
      refreshBankAccess(userAccess, bankAccessId).then(response => {
        if (response.status == 201) {
          console.log('Refreshed the bank access');
        } else {
          console.log('Could not refresh the bank access');
        }
      });
    });
  };

  const renewConsent = href => {
    console.log('Renewing user consent for bank');
    getAsyncStorage('User_data').then(userAccess => {
      renewUserConsent(userAccess, href).then(response => {
        const location = response.headers.get('Location');
        if (location == null) {
          console.log('Could not create consent renewal URL.');
        } else {
          const redirectURL = location + `&callbackUrl=${initialUrl}`;
          Linking.openURL(redirectURL);
        }
      });
    });
  };

  const retrieveAccounts = () => {
    console.log('Retrieving bank accesses');
    getAsyncStorage('User_data').then(userAccess => {
      getBankAccesses(userAccess).then(response => {
        const accesses = [];
        Object.keys(response).forEach(function (bankAccessId) {
          // accounts[bankAccessId] is the bank access object
          response[bankAccessId]['bankprodukte'].forEach(bankProduct => {
            bankProduct['bankAccessId'] = bankAccessId;
            accesses.push(bankProduct);
          });
        });
        const groupedAccesses = accesses.reduce((accesses, elem) => {
          const titles = accesses.map(item => item.title);
          const sectionObj = getSection(elem.kategorie, elem.saldo);
          const sectionTitle = sectionObj.title;
          const sectionIndex = sectionObj.index;
          elem.sectionTitle = sectionTitle;
          elem['index'] = sectionIndex;
          if (titles.includes(sectionTitle)) {
            accesses
              .filter(item => item.title == sectionTitle)[0]
              .content.push(elem);
          } else {
            accesses.push({
              title: sectionTitle,
              content: [elem],
            });
          }
          accesses.sort(compare);
          return accesses;
        }, []);
        dispatch({type: 'LOAD_ACCESSES', listOfAccesses: groupedAccesses}); // sets loading to false and sets accounts
      });
    });
  };

  // TODO: uncomment once BanksAPI access is reenabled
  // useEffect(() => {
  //   const unsubscribe = navigation.addListener('focus', () => {
  //     retrieveAccounts()
  //   });
  //   return unsubscribe;
  // }, [navigation]);

  const addAccount = () => {
    getAsyncStorage('User_data').then(userTokenFromStorage => {
      createBankAccess(userTokenFromStorage).then(response => {
        const location = response.headers.get('Location');
        if (location == null) {
          console.log('Could not create bank access URL.');
        } else {
          const redirectURL = location + `&callbackUrl=${initialUrl}`;
          Linking.openURL(redirectURL);
        }
      });
    });
  };

  const updateSections = activeSectionsIn =>
    setActiveSections(activeSectionsIn);

  // render components
  const renderHeader = section => {
    return (
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionHeaderText}>{section.title}</Text>
        <View style={styles.sectionHeaderIcon}>
          {activeSections.includes(section.content[0].index) ? ( // change to up arrow if item is opened
            <Icon
              name="keyboard-arrow-up"
              color={WHITE_DARK}
              size={35}
              style={{backgroundColor: theme.PRIMARY_BACKGROUND_COLOR}}
            />
          ) : (
            <Icon
              name="keyboard-arrow-down"
              color={WHITE_DARK}
              size={35}
              style={{backgroundColor: theme.PRIMARY_BACKGROUND_COLOR}}
            />
          )}
        </View>
      </View>
    );
  };

  console.log(state.bankAccesses);

  const renderContent = section => {
    return (
      <FlatList
        style={styles.sectionContent}
        data={section.content}
        scrollEnabled={false}
        keyExtractor={(item, index) => `list-item-${index}`}
        renderItem={({item}) => (
          <TouchableOpacity
            style={[
              styles.accountContainer,
              {backgroundColor: theme.PRIMARY_BACKGROUND_COLOR},
            ]}
            onPress={() => {
              if (item.sectionTitle == 'Current & Savings') {
                navigation.navigate('Account Information', {
                  screen: 'Account Information', // this needs to be specifically stated to allow passing of params into nested navigator
                  params: {
                    fromAccount: item,
                  },
                });
              } else if (item.sectionTitle == 'Investment') {
                navigation.navigate('Depot Information', {
                  screen: 'Depot Information', // this needs to be specifically stated to allow passing of params into nested navigator
                  params: {
                    fromAccount: item,
                  },
                });
              } else {
                // 'Credit Cards'
                navigation.navigate('Card Information', {
                  screen: 'Card Information', // this needs to be specifically stated to allow passing of params into nested navigator
                  params: {
                    fromAccount: item,
                  },
                });
              }
            }}>
            <View style={styles.accountContainerTop}>
              <Image
                style={styles.bankLogo}
                source={getLogoSourcePath(item.kreditinstitut, false)}
              />
              <View style={styles.labelAndBankIdContainer}>
                <Text style={styles.accountContainerTopText}>
                  {item.bezeichnung.trim()}
                </Text>
              </View>
              {item.relations.filter(relation => relation.rel == 'start_sca')
                .length != 0 ? (
                <TouchableOpacity
                  style={styles.refreshButton}
                  onPress={() =>
                    renewConsent(
                      item.relations.filter(
                        relation => relation.rel == 'start_sca',
                      )[0].href,
                    )
                  }>
                  <Image
                    source={require('resources/img/refresh.png')}
                    style={styles.refreshButtonImg}
                  />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={styles.refreshButton}
                  onPress={() => forceRefreshFromBank(item.bankAccessId)}>
                  <Image
                    source={require('resources/img/refresh.png')}
                    style={styles.refreshButtonImg}
                  />
                </TouchableOpacity>
              )}
            </View>
            <View style={styles.accountContainerMiddle}>
              <Text style={styles.accountContainerMiddleText}>
                {item.kategorie}
              </Text>
              <Text style={styles.accountContainerMiddleText}>
                {formatAmount(item.saldo)} ({item.waehrung})
              </Text>
            </View>
            {item.relations.filter(
              relation => relation.rel == 'start_ueberweisung',
            ).length > 0 && (
              <View style={styles.accountContainerBottom}>
                <TouchableOpacity
                  style={[styles.payTransferButton, styles.payButton]}
                  onPress={() => {
                    navigation.navigate('Make a payment', {
                      screen: 'Make a payment', // this needs to be specifically stated to allow passing of params into nested navigator
                      params: {
                        fromAccount: item,
                        url: item.relations.filter(
                          relation => relation.rel == 'start_ueberweisung',
                        )[0].href,
                      },
                    });
                  }}>
                  <Text style={styles.payTransferButtonText}>PAY</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.payTransferButton, styles.transferButton]}
                  onPress={() =>
                    navigation.navigate('Transfer between accounts', {
                      screen: 'Transfer between accounts', // this needs to be specifically stated to allow passing of params into nested navigator
                      params: {
                        accountsList: state.bankAccesses.filter(
                          bankAccess => bankAccess.title == 'Current & Savings',
                        )[0].content,
                        fromAccount: item,
                        url: item.relations.filter(
                          relation => relation.rel == 'start_ueberweisung',
                        )[0].href,
                      },
                    })
                  }>
                  <Text style={styles.payTransferButtonText}>TRANSFER</Text>
                </TouchableOpacity>
              </View>
            )}
          </TouchableOpacity>
        )}
      />
    );
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      refreshControl={
        <RefreshControl
          tintColor={WHITE_DARK}
          refreshing={state.isRefreshing}
          value={state.bankAccesses}
          onRefresh={onRefreshControlPulled}
        />
      }>
      {state.isLoading ? (
        <ActivityIndicator size="large" style={styles.activityIndicator} />
      ) : (
        <Accordion
          containerStyle={styles.accordion}
          sections={state.bankAccesses}
          activeSections={activeSections}
          renderHeader={renderHeader}
          renderContent={renderContent}
          onChange={updateSections}
        />
      )}
      <View style={styles.addAccountContainer}>
        <TouchableOpacity
          style={styles.addAccountButton}
          onPress={() => addAccount()}>
          <Text
            style={[
              styles.addAccountButtonText,
              {color: theme.PRIMARY_BACKGROUND_COLOR},
            ]}>
            {t('Finances.addBTN')}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// util functions
const getSection = (kategorie, balance) => {
  switch (kategorie) {
    case 'GIROKONTO':
    case 'TAGESGELDKONTO':
      return {
        title: 'Current & Savings',
        index: 0,
      };
    case 'DEPOT':
      return {
        title: 'Investment',
        index: 1,
      };
    case 'VISA':
      return {
        title: 'Credit Cards',
        index: 2,
      };
    case 'BAUSPARVERTRAG':
      if (balance >= 0) {
        // this is a savings account
        return {
          title: 'Current & Savings',
          index: 0,
        };
      } else {
        return {
          title: 'Loans',
          index: 3,
        };
      }
    default:
      return {
        title: 'Other',
        index: 4,
      };
  }
};

// sort array bay increasing index returned from getSection function
function compare(sectionA, sectionB) {
  if (sectionA.content[0].index < sectionB.content[0].index) {
    return -1;
  }
  return 1;
}

const styles = StyleSheet.create({
  container: {},
  activityIndicator: {
    marginTop: '5%',
  },
  accordion: {
    width: '100%',
  },
  sectionHeader: {
    padding: '2%',
    flexDirection: 'row',
  },
  sectionHeaderText: {
    fontSize: FONT_SIZE_STANDARD_LARGE,
  },
  sectionHeaderIcon: {
    alignSelf: 'center',
    position: 'absolute',
    right: 0,
  },
  sectionContent: {},
  accountContainer: {
    alignSelf: 'center',
    width: '97%',
    marginVertical: '1%',
  },
  accountContainerTop: {
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    flexDirection: 'row',
    backgroundColor: GREY_EXTRA_DARK,
    padding: '2%',
    borderWidth: 0,
    marginBottom: -1, // otherwise a line is shown between accountContainerTop and accountContainerMiddle
  },
  bankLogo: {
    flex: 1,
    width: null,
    height: null,
    resizeMode: 'contain',
    marginRight: '2%',
  },
  labelAndBankIdContainer: {
    flex: 10,
  },
  refreshButton: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  refreshButtonImg: {
    flex: 1,
    width: null,
    height: null,
    resizeMode: 'contain',
  },
  accountContainerMiddle: {
    backgroundColor: GREY_EXTRA_DARK,
    alignItems: 'flex-start',
    padding: '1%',
    borderWidth: 0,
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
  },
  accountContainerBottom: {
    backgroundColor: GREY_EXTRA_DARK,
    flexDirection: 'row',
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
  },
  addAccountContainer: {
    width: '100%',
    alignItems: 'center',
    marginVertical: '2%',
    position: 'relative',
    bottom: 0,
  },
  addAccountButton: {
    width: '60%',
    padding: '1.5%',
    borderRadius: 10,
  },
  addAccountButtonText: {
    textAlign: 'center',
    fontSize: FONT_SIZE_HEADING,
  },
  payTransferButton: {
    flex: 1,
    margin: '1%',
    marginTop: '0%',
    padding: '2%',
    borderColor: GREY_DARK,
    borderWidth: 0.5,
    borderRadius: 5,
    backgroundColor: GREY_EXTRA_DARK,
  },
  payTransferButtonText: {
    color: WHITE_DARK,
    textAlign: 'center',
  },
  payButton: {
    marginRight: '0.5%',
  },
  transferButton: {
    marginLeft: '0.5%',
  },
  accountContainerTopText: {
    color: GREY_EXTRA_LIGHT,
  },
  accountContainerMiddleText: {
    fontSize: FONT_SIZE_SMALL,
    color: GREY_MEDIUM,
  },
});
