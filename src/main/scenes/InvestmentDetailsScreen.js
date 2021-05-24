import React, { useEffect, useState, useReducer } from 'react';
import { ActivityIndicator, StyleSheet, SectionList, Text, TextInput, View, TouchableOpacity, Image, Icon } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR, FONT_SIZE_STANDARD, FONT_SIZE_SMALL, FONT_SIZE_STANDARD_SMALL } from 'resources/styles/typography';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAsyncStorage } from '../util/StorageHelper';
import { base_url, joinPath, getTransactions, queryTurnovers } from '../util/BanksApiUtils';
import { getLogoSourcePath, getRealBankName, getRealBankId } from '../util/AccountUtils';
import { GREY_LIGHT, WHITE, SECONDARY } from 'resources/styles/colours';
import { BLACK, GREY_DARK, GREY_EXTRA_LIGHT, GREY_MEDIUM, RED_STANDARD, GREEN_STANDARD } from '../resources/styles/colours';
import Moment from 'moment';
import { FONT_SIZE_STANDARD_LARGE } from '../resources/styles/typography';
import {
  LineChart,
  BarChart,
  PieChart,
  ProgressChart,
  ContributionGraph,
  StackedBarChart
} from "react-native-chart-kit";

export function TransactionDetailsScreen({ route, navigation }) {
  const { transaction } = route.params;
  
  const chartConfig = {
    backgroundColor: "#e26a00",
    backgroundGradientFrom: "#1E2923",
    backgroundGradientFromOpacity: 0,
    backgroundGradientTo: "#08130D",
    backgroundGradientToOpacity: 0.5,
    decimalPlaces: 2, // optional, defaults to 2dp
    color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    strokeWidth: 2, // optional, default 3
    barPercentage: 0.5,
    useShadowColorFromDataset: false, // optional
    style: {
      borderRadius: 16
    },
    propsForDots: {
      r: "6",
      strokeWidth: "2",
      stroke: "#ffa726"
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.transactionContainer}>
        <Text style={styles.subHeader}>Recipient</Text>
        <Text style={styles.fieldText}>{transaction.gegenkontoInhaber}</Text>
        <Text style={styles.fieldText}>{transaction.gegenkontoIban}</Text>
        <Text style={styles.subHeader}>Amount</Text>
        {transaction.betrag > 0 ? (
          <Text style={styles.fieldText}>
            +{transaction.betrag.toFixed(2)}€
          </Text>
        ) : (
          <Text style={styles.fieldText}>
            {transaction.betrag.toFixed(2)}€
          </Text>
        )}
        <Text style={styles.subHeader}>Reference</Text>
        <Text style={styles.fieldText}>{transaction.verwendungszweck}</Text>
        <Text style={styles.subHeader}>Category</Text>
        <Text style={styles.fieldText}>{transaction.tags[0].displayName}</Text>
        <Text style={styles.subHeader}>Date posted</Text>
        <Text style={styles.fieldText}>{Moment(transaction.wertstellungsdatum).format('DD MMM YYYY').toString()}</Text>
        <Text style={styles.subHeader}>Transaction date</Text>
        <Text style={styles.fieldText}>{Moment(transaction.buchungsdatum).format('DD MMM YYYY').toString()}</Text>
        <LineChart
          data={{
            labels: ["January", "February", "March", "April", "May", "June"],
            datasets: [
              {
                data: [
                  Math.random() * 100,
                  Math.random() * 100,
                  Math.random() * 100,
                  Math.random() * 100,
                  Math.random() * 100,
                  Math.random() * 100
                ],
                color: (opacity = 1) => `rgba(134, 65, 244, ${opacity})`, // optional
                strokeWidth: 2 // optional
              }
            ],
            legend: ["Rainy Days"] // optional
          }}
          width={200} // from react-native
          height={220}
          yAxisLabel="$"
          yAxisSuffix="k"
          yAxisInterval={1} // optional, defaults to 1
          verticalLabelRotation={30}
          chartConfig={chartConfig}
          bezier
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
    },
    transactionContainer: {
      width: '100%',
      paddingHorizontal: '1%'
    },
    subHeader: {
      marginTop: '3%'
    },
    fieldText: {
      color: GREY_MEDIUM,
      fontSize: FONT_SIZE_SMALL
    }
});