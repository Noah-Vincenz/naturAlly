import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR } from 'resources/styles/typography';
import { WHITE, SECONDARY, GREEN_TARGETS } from 'resources/styles/colours'
import { GREY_LIGHT, GREY_EXTRA_LIGHT, DARK_BACKGROUND } from 'resources/styles/colours';
import { getAsyncStorage } from 'src/util/StorageHelper';
import { getBankAccesses, getPortfolioPositions } from '../util/BanksApiUtils';
import { FONT_SIZE_SMALL } from '../resources/styles/typography';
import { GREY_EXTRA_DARK, WHITE_DARK } from '../resources/styles/colours';
import {
  LineChart,
  BarChart,
  PieChart,
  ProgressChart,
  ContributionGraph,
  StackedBarChart
} from "react-native-chart-kit";
import { Dimensions } from "react-native";

const screenWidth = Dimensions.get("window").width;

export function ImpactScreen({ navigation }) {
  const [portfolios, setPortfolios] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [isRefreshing, setRefreshing] = useState(true);

  const chartConfig = {
    backgroundGradientFromOpacity: 0,
    backgroundGradientToOpacity: 0,
    decimalPlaces: 2, // optional, defaults to 2dp
    color: (opacity = 0) => GREEN_TARGETS,
    strokeWidth: 2, // optional, default 3
    barPercentage: 0.5,
    useShadowColorFromDataset: false, // optional
    propsForDots: {
      r: "0",
    },
    propsForBackgroundLines: {
      stroke: GREY_EXTRA_DARK // disable grid
    }
  };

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
      {isLoading ? <ActivityIndicator style={styles.activityIndicator} size='large'/> : (
        <FlatList 
          style={styles.accountsListContainer}
          data={portfolios}
          keyExtractor={(item, index) => `list-item-${index}`}
          refreshControl={
            <RefreshControl
              tintColor={WHITE_DARK}
              refreshing={isRefreshing}
              value={portfolios}
              onRefresh={onRefreshControlPulled}
            />
          }
          renderItem={({item}) => 
            <TouchableOpacity style={styles.itemContainer} onPress={() => {
              navigation.navigate('Investment Details', {
                investment: item
              });
            }}>
              <View style={styles.textContainer}>
                <Text>{trimName(item.name)}</Text>
                <Text style={styles.smallText}>{item.kurs}</Text>
                <Text style={styles.smallText}>{(item.menge * item.kurs).toFixed(2)}{item.waehrung}</Text>
              </View>
              <View style={styles.lineChartContainer}>
                <LineChart
                  data={{
                    datasets: [
                      {
                        data: [
                          Math.random(),
                          Math.random(),
                          Math.random(),
                          Math.random(),
                          Math.random(),
                          Math.random()
                        ],
                        strokeWidth: 3 // optional, line width
                      }
                    ]
                  }}
                  width={screenWidth * 0.35 } // - 2% because of 2% padding inside itemContainer
                  height={70}
                  style={{ paddingRight: 0 }}
                  chartConfig={chartConfig}
                  withHorizontalLabels={false}
                  bezier
                />
              </View>
            </TouchableOpacity>
          }
        />
      )}
    </View>
  );
}

function trimName(initialString) {
  if(initialString.length > 12) {
    const newStr = initialString.substring(0, 12);
    if (newStr[11] == " ") return newStr.trim();
    else return newStr + ".";
  } else {
    return initialString
  }
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  activityIndicator: {
    marginTop: '5%'
  },
  itemContainer: {
    backgroundColor: GREY_EXTRA_DARK,
    marginVertical: '2%',
    padding: '2%',
    flexDirection: 'row',
    width: '100%'
  },
  textContainer: {
    width: '50%',
  },
  lineChartContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    width: '50%',
  },
  smallText: {
    fontSize: FONT_SIZE_SMALL
  }
});