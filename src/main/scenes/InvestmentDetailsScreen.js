import React, { useEffect, useState, useReducer } from 'react';
import { ActivityIndicator, StyleSheet, SectionList, Text, TextInput, View, TouchableOpacity, Image, Icon } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR, FONT_SIZE_STANDARD, FONT_SIZE_SMALL, FONT_SIZE_STANDARD_SMALL } from 'resources/styles/typography';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAsyncStorage } from '../util/StorageHelper';
import { base_url, joinPath, getTransactions, queryTurnovers } from '../util/BanksApiUtils';
import { getLogoSourcePath, getRealBankName, getRealBankId } from '../util/AccountUtils';
import { GREY_LIGHT, WHITE, SECONDARY } from 'resources/styles/colours';
import { BLACK, GREY_DARK, GREY_EXTRA_LIGHT, GREY_MEDIUM, RED_STANDARD, GREEN_STANDARD, GREEN_TARGETS } from '../resources/styles/colours';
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
import { Dimensions } from "react-native";
import { ScrollView } from 'react-native-gesture-handler';

const screenWidth = Dimensions.get("window").width;

// TODO: add date time picker to pick time window of value development

export function InvestmentDetailsScreen({ route, navigation }) {
  const { investment } = route.params;
  
  const chartConfig = {
    // backgroundColor: "#e26a00",
    backgroundGradientFromOpacity: 0,
    backgroundGradientToOpacity: 0,
    backgroundGradientFrom: "#1E2923",
    backgroundGradientFromOpacity: 0,
    backgroundGradientTo: "#08130D",
    backgroundGradientToOpacity: 0.5,
    decimalPlaces: 2, // optional, defaults to 2dp
    // color: (opacity = 0) => GREEN_TARGETS,
    color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    strokeWidth: 2, // optional, default 3
    barPercentage: 0.5,
    useShadowColorFromDataset: false, // optional
    style: {
      borderRadius: 16
    },
    propsForDots: {
      r: "2",
      strokeWidth: "2",
      stroke: "#ffa726"
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.titleText}>{trimName(investment.name)}</Text>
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
            // legend: ["Development"] // optional
          }}
          width={screenWidth} // from react-native
          height={450}
          yAxisLabel="$"
          yAxisSuffix="k"
          yAxisInterval={1} // optional, defaults to 1
          verticalLabelRotation={50}
          chartConfig={chartConfig}
          bezier
        />
        <Text style={styles.subHeader}>Name</Text>
        <Text style={styles.fieldText}>{investment.name}</Text>
        <Text style={styles.subHeader}>Gesamtwert</Text>
        <Text style={styles.fieldText}>{investment.gesamtwert}</Text>
        <Text style={styles.subHeader}>Handelsplatz</Text>
        <Text style={styles.fieldText}>{investment.handelsplatz}</Text>
        <Text style={styles.subHeader}>Kurs</Text>
        <Text style={styles.fieldText}>{investment.kurs}</Text>
        <Text style={styles.subHeader}>Kursdatum</Text>
        <Text style={styles.fieldText}>{investment.kursDatum}</Text>
        <Text style={styles.subHeader}>Menge</Text>
        <Text style={styles.fieldText}>{investment.menge}</Text>
        <Text style={styles.subHeader}>Waehrung</Text>
        <Text style={styles.fieldText}>{investment.waehrung}</Text>
        <Text style={styles.subHeader}>Wkn</Text>
        <Text style={styles.fieldText}>{investment.wkn}</Text>
      </ScrollView>
    </View>
  );
};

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
      alignItems: 'flex-start',
    },
    scrollView: {
      paddingHorizontal: '2%'
    },
    titleText: {
      alignSelf: 'center',
      marginVertical: '2%'
    },
    subHeader: {
      marginTop: '3%'
    },
    fieldText: {
      color: GREY_MEDIUM,
      fontSize: FONT_SIZE_SMALL
    },
});