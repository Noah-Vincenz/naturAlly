import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR } from 'resources/styles/typography';
import { WHITE, SECONDARY, GREEN_TARGETS } from 'resources/styles/colours'
import { GREY_LIGHT, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import { getAsyncStorage } from 'src/util/StorageHelper';
import { getBankAccesses, getPortfolioPositions } from '../util/BanksApiUtils';
import { FONT_SIZE_SMALL } from '../resources/styles/typography';
import { GREY_EXTRA_DARK } from '../resources/styles/colours';

export function ImpactScreen({ navigation }) {
  const [portfolios, setPortfolios] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [isRefreshing, setRefreshing] = useState(true);

  const onRefreshControlPulled = useCallback(() => {
    setRefreshing(true)
    loadPortfolio()
  }, []);

  const loadPortfolio = () => {
    console.log("Retrieving portfolios")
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
        const promises = [];
        accesses.forEach(function(bankAccess) {
          const url = bankAccess.relations.filter(relation => relation.rel == "get_depotpositionen")
          if(url.length > 0) {
            promises.push(getPortfolioPositions(userAccess, url[0].href));
          }
        })
        Promise.all(promises)
        .then(results => {
          setPortfolios(results.flat())
          console.log(results.flat())
          setLoading(false)
          setRefreshing(false)
        })
      });
    });
  }
  
  useEffect(() => {
    // to run whenever screen is loading
    const unsubscribe = navigation.addListener('focus', () => {
      loadPortfolio()
    });
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      {isLoading ? <ActivityIndicator size='large'/> : (
        <FlatList 
          style={styles.accountsListContainer}
          data={portfolios}
          keyExtractor={(item, index) => `list-item-${index}`}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              value={portfolios}
              onRefresh={onRefreshControlPulled}
            />
          }
          renderItem={({item}) => 
            <View style={styles.itemContainer}>
              <Text>{item.name}</Text>
              <Text style={styles.smallText}>{item.kurs}</Text>
              <Text style={styles.smallText}>{(item.menge * item.kurs).toFixed(2)}{item.waehrung}</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
  },
  itemContainer: {
    backgroundColor: GREY_EXTRA_DARK,
    marginVertical: '2%',
    padding: '2%'
  },
  smallText: {
    fontSize: FONT_SIZE_SMALL
  }
});