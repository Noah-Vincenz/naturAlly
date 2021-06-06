import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { PieChart } from "react-native-chart-kit";
import { Dimensions } from "react-native";
import { BLUE_COMMUNICATION_DARK, GREEN_TARGETS, GREY_DARK, GREY_EXTRA_DARK, GREY_EXTRA_LIGHT, GREY_LIGHT, GREY_MEDIUM, WHITE_DARK } from '../../resources/styles/colours';
import { getAsyncStorage } from '../../util/StorageHelper';
import { getBankAccesses, queryTurnovers, queryCategorisedTurnovers } from '../../util/BanksApiUtils';
import { validate } from 'uuid';
import { CustomPieChart } from 'src/scenes/goals/CustomPieChart.js'
import { FONT_SIZE_SMALL, FONT_SIZE_STANDARD_SMALL } from '../../resources/styles/typography';

export function GoalsScreen({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const data = [];

  useEffect(() => {
    getAsyncStorage('userToken')
    .then((userAccess) => {
      getBankAccesses(userAccess)
      .then((response) => {
        const accesses = []
        Object.keys(response).forEach(function(bankAccessId) {
          // accounts[bankAccessId] is the bank access object
          response[bankAccessId]['bankprodukte'].forEach((bankProduct) => {
            bankProduct['bankAccessId'] = bankAccessId;
            // VISA does not have categories for payments
            if (bankProduct['kategorie'] == 'GIROKONTO'|| bankProduct['kategorie'] == 'TAGESGELDKONTO' || bankProduct['kategorie'] == 'VISA') {
              accesses.push(bankProduct);
            }
          })
        });
        const promises = [];
        accesses.forEach((access) => {
          promises.push(queryCategorisedTurnovers(access.bankAccessId, access.id, userAccess));
        });
        Promise.all(promises)
        .then(transactions => {
          const dict = {};
          transactions.flat().forEach((transaction) => {   
            const category = transaction.category;
            const betrag = transaction.betrag;
            if (dict[category] == null) {
              dict[category] = Math.abs(betrag)
            } else {
              const currVal = dict[category]
              dict[category] = currVal + Math.abs(betrag)
            }
          });
          for (const [key, value] of Object.entries(dict)) {
            data.push({
              name: key,
              amount: Number(value.toFixed(2)),
            });
          }
          data.sort(compare);
          setCategories(data);
          setLoading(false)
        });
      });
    })
    .catch((error) => console.error(error))
  }, []);

  return (
    <View style={styles.container}>
      {isLoading ? <ActivityIndicator size='large' style={styles.activityIndicator}/> : (
        <View style={styles.mainContainer}>
          <CustomPieChart data={categories.slice().splice(0, 5)} accessor='amount' absolute={false} />
          <View style={styles.headerContainer}>
            <Text style={[styles.categoryHeader, styles.headerText]}>Category</Text>
            <Text style={[styles.amountHeader, styles.headerText]}>Amount</Text>
          </View>
          <FlatList 
            style={styles.sectionContent}
            data={categories}
            scrollEnabled={true}
            keyExtractor={(item, index) => `list-item-${index}`}
            renderItem={({item}) => 
              <View style={styles.categoryAmountContainer} onPress={() => {
                navigation.navigate('Transaction Details', {
                  transaction: item
                });
              }}>
                <Text style={[styles.categoryAmountText, styles.categoryText]}>
                  {item.name}
                </Text>
                <Text style={[styles.categoryAmountText, styles.amountText]}>
                  {formatAmount(item.amount.toFixed(2))}€
                </Text>
              </View>
            }
          />
        </View>
      )}
    </View>
  );
}

// sort array by decreasing population
function compare(elemA, elemB) {
  return elemB.amount - elemA.amount
}

function getRndInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1) ) + min;
}

// .toLocaleString("en-US") doesnt work because this will remove our 2 trailing decimal places
function formatAmount(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainContainer: {
    width: '100%',
    height: '100%',
  },
  headerText: {
    color: GREY_LIGHT,
    fontSize: FONT_SIZE_STANDARD_SMALL
  },
  headerContainer: {
    flexDirection: 'row',
    width: '100%',
    marginTop: '5%',
    paddingBottom: '2%',
    paddingHorizontal: '2%',
    borderColor: GREY_DARK,
    borderBottomWidth: 0.5,
  },
  categoryHeader: {
    flex: 1.3,
    textAlign: 'left',
  },
  amountHeader: {
    flex: 1,
    textAlign: 'right',
  },
  categoryAmountContainer: {
    flexDirection: 'row',
    borderColor: GREY_DARK,
    borderBottomWidth: 0.5,
    backgroundColor: GREY_EXTRA_DARK,
    padding: '1%',
    paddingVertical: '3%',
  },
  categoryAmountText: {
    color: GREY_MEDIUM,
    fontSize: FONT_SIZE_SMALL
  },
  categoryText: {
    flex: 2.5,
    textAlign: 'left',
  },
  amountText: {
    flex: 1,
    textAlign: 'right',
  },
  pieChart: {
  },
});