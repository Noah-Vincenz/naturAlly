import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { GREEN_TARGETS } from 'resources/styles/colours'
import { getAsyncStorage } from 'src/util/StorageHelper';
import { getBankAccesses, getPortfolioPositions } from '../../util/BanksApiUtils';
import { FONT_SIZE_SMALL, FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from '../../resources/styles/typography';
import { DARK_BACKGROUND, GREEN_DARK, GREY_DARK, GREY_EXTRA_DARK, GREY_LIGHT, GREY_MEDIUM, WHITE_DARK } from '../../resources/styles/colours';
import { LineChart } from "react-native-chart-kit";
import { Dimensions } from "react-native";

const screenWidth = Dimensions.get("window").width;

export function PortfolioScreen({ route, navigation }) {
  const [portfolios, setPortfolios] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [isRefreshing, setRefreshing] = useState(true);
  const { bankAccessId, id } = route.params;

  const chartConfig = {
    backgroundColor: (opacity = 0) => GREEN_DARK,
    backgroundGradientFrom: WHITE_DARK,
    // backgroundGradientTo: '#444',
    backgroundGradientFromOpacity: 0,
    backgroundGradientToOpacity: 0,
    decimalPlaces: 2, // optional, defaults to 2dp
    color: (opacity = 0) => GREEN_DARK,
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
    getAsyncStorage('User_data')
    .then((userAccess) => {
      getPortfolioPositions(userAccess, bankAccessId, id)
      .then((porfolioPositions) => {
        setPortfolios(porfolioPositions)
        setLoading(false)
        setRefreshing(false)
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
              <View style={styles.innerItemContainer}>
                <View style={styles.textContainer}>
                  <Text style={styles.topText}>{trimName(item.name)}</Text>
                  <Text style={styles.subText}>{item.name}</Text>
                  <Text style={styles.smallText}>{item.kurs}</Text>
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
    backgroundColor: DARK_BACKGROUND,
    padding: '2%',
    width: '100%',
  },
  innerItemContainer: {
    paddingBottom: '2%',
    flexDirection: 'row',
    borderBottomColor: GREY_EXTRA_DARK,
    borderBottomWidth: 0.5
  },
  textContainer: {
    width: '50%',
    marginBottom: '2%'
  },
  lineChartContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    width: '50%',
  },
  topText: {
    color: WHITE_DARK,
    fontSize: FONT_SIZE_STANDARD_SMALL,
    marginVertical: '1%'
  },
  subText: {
    color: GREY_DARK,
    fontSize: FONT_SIZE_SMALL,
    marginVertical: '1%'
  },
  smallText: {
    fontSize: FONT_SIZE_SMALL,
    marginVertical: '0.5%'
  }
});