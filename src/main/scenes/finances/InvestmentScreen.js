import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_SMALL_16,
} from '../../resources/styles/typography';
import { FONT_FAMILY_NETTO_PRO } from '../../resources/styles/fontfamily';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  GRAY_BLACK,
  GRAY_DARK,
  GREEN_SUCCESS,
  GREY_DARK_EXTRA,
  GREY_EXTRA_DARK_1,
  GREY_MEDIUM,
  RED_ERROR,
  WHITE,
} from '../../resources/styles/colours';
import Icon from 'react-native-vector-icons/Ionicons';
import { LineChart } from 'react-native-chart-kit';
import { getRandomNumber } from '../../util/RandomGenerator';

const screenWidth = Dimensions.get('window').width;
export default function InvestmentScreen({ navigation }) {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();
  const performanceData = [
    {
      label: 'Past week',
      value: '-11%',
      isProfit: false,
    },
    {
      label: 'Past month',
      value: '-5%',
      isProfit: false,
    },
    {
      label: 'Past year',
      value: '+2%',
      isProfit: true,
    },
  ];

  const labelChartData = [
    { rangeTime: '1H', isSelected: true },
    { rangeTime: '1D', isSelected: false },
    { rangeTime: '1W', isSelected: false },
    { rangeTime: '1M', isSelected: false },
    { rangeTime: '1Y', isSelected: false },
    { rangeTime: 'All', isSelected: false },
  ];

  const [selectedIndex, setSelectedIndex] = useState(0);

  const chartData = {
    datasets: [
      {
        data: [
          getRandomNumber(),
          getRandomNumber(),
          getRandomNumber(),
          getRandomNumber(),
          getRandomNumber(),
          getRandomNumber(),
        ],
        color: (opacity = 1) => 'rgba(104, 170, 109, 1)',
      },
    ],
  };

  const chartConfig = {
    backgroundColor: 'transparent',
    backgroundGradientFrom: 'transparent',
    backgroundGradientTo: 'transparent',
    decimalPlaces: 2, // optional, defaults to 2dp
    color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    style: {
      borderRadius: 16,
    },
  };

  const assetsData = [
    {
      shortName: 'AMZN',
      longName: 'Amazon.com Inc',
      value1: '158.08232',
      value2: '3,032.80€',
      netProfit: '+2%',
      isProfit: true,
    },
    {
      shortName: 'AAPL',
      longName: 'Apple Inc',
      value1: '158.08232',
      value2: '3,032.80€',
      netProfit: '-11%',
      isProfit: false,
    },
    {
      shortName: 'TFAI',
      longName: 'Tommorow focus AG Inhaberaktien O.N.',
      value1: '132.84',
      value2: '6,232.80€',
      netProfit: '+0.72%',
      isProfit: true,
    },
  ];

  const renderAssets = ({ item, index }) => {
    return (
      <TouchableOpacity
        key={index}
        onPress={() =>
          navigation.navigate('Investment Details', { assetInvestmentData: item })
        }
        style={[styles.block, { paddingVertical: 15, marginVertical: hp('1%') }]}>
        <View style={{ flexDirection: 'row', flex: 1 }}>
          <View style={{ flex: 0.25, alignItems: 'center' }}>
            <View style={styles.round}>
              <Text style={[styles.labelText, { fontSize: 12 }]}>
                {item.shortName}
              </Text>
            </View>
          </View>
          <View style={{ flex: 0.55 }}>
            <Text style={[styles.labelText, { marginTop: 4 }]}>{item.longName}</Text>
            <Text style={[styles.labelText, { marginTop: 10 }]}>
              {item.value1}
            </Text>
            <Text style={styles.labelText}>{item.value2}</Text>
          </View>
          <View style={{ flex: 0.2, alignItems: 'center', flexDirection: 'row' }}>
            <Text
              style={[
                styles.label,
                { color: item.isProfit ? GREEN_SUCCESS : RED_ERROR },
              ]}>
              {item.netProfit}
            </Text>
            {item.isProfit ? (
              <Icon
                name="ios-arrow-up-outline"
                color={GREEN_SUCCESS}
                size={18}
              />
            ) : (
              <Icon name="ios-arrow-down-outline" color={RED_ERROR} size={18} />
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const listHeaderComponent = () => {
    return (
      <View>
        <View style={[styles.block, styles.rowContainer]}>
          <Text style={styles.labelText}>Your balance</Text>
          <Text style={styles.labelText}>45,455.31 €</Text>
        </View>

        <Text style={styles.label}>Performance</Text>

        {performanceData.map((item, index, arr) => {
          const lastElement = arr.length - 1 == index;
          return (
            <View key={index}>
              <View style={styles.rowContainer}>
                <Text style={styles.smallLabel}>{item.label}</Text>
                <View style={{ flexDirection: 'row' }}>
                  <Text
                    style={[
                      styles.smallLabel,
                      { color: item.isProfit ? GREEN_SUCCESS : RED_ERROR },
                    ]}>
                    {item.value}
                  </Text>
                  <Text
                    style={[
                      styles.smallLabel,
                      { color: item.isProfit ? GREEN_SUCCESS : RED_ERROR },
                    ]}>
                    {item.isProfit ? (
                      <Icon
                        name="ios-arrow-up-outline"
                        color={GREEN_SUCCESS}
                        size={18}
                      />
                    ) : (
                      <Icon
                        name="ios-arrow-down-outline"
                        color={RED_ERROR}
                        size={18}
                      />
                    )}
                  </Text>
                </View>
              </View>
              {!lastElement && (
                <View style={{ borderBottomWidth: 1, borderColor: GRAY_BLACK }} />
              )}
            </View>
          );
        })}

        <View testID="@LineChart">
          <LineChart
            data={chartData}
            transparent
            withVerticalLines={false}
            withHorizontalLines={false}
            withDots={false}
            withHorizontalLabels={false}
            withShadow={false}
            width={Dimensions.get('window').width}
            height={220}
            chartConfig={chartConfig}
            bezier
            style={{
              marginVertical: 8,
            }}
          />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            {labelChartData.map((item, index) => (
              <TouchableOpacity
                testID="@Button"
                key={index}
                onPress={() => setSelectedIndex(index)}
                style={[
                  selectedIndex == index ? styles.selectedWhite : null,
                  styles.center,
                ]}>
                <Text
                  style={[
                    styles.labelText,
                    selectedIndex == index
                      ? { color: theme.PRIMARY_BACKGROUND_COLOR }
                      : null,
                  ]}>
                  {item.rangeTime}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <Text style={styles.label}>Assets</Text>
      </View>
    );
  };

  return (
    <View style={styles.container} testID="@InvestmentScreen">
      <FlatList
        data={assetsData}
        contentContainerStyle={{ flexGrow: 1 }}
        keyExtractor={(item, index) => `list-item-${index}`}
        ListHeaderComponent={listHeaderComponent}
        renderItem={renderAssets}
        style={styles.b}
      />
    </View>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
      marginHorizontal: wp('4%'),
    },
    label: {
      fontSize: FONT_SIZE_SMALL_16,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
    },
    smallLabel: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
    },
    block: {
      backgroundColor: GREY_DARK_EXTRA,
      borderRadius: 10,
      marginVertical: hp('1.5%'),
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: GREY_EXTRA_DARK_1,
    },
    labelText: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: GREY_MEDIUM,
    },
    upperCase: {
      textTransform: 'uppercase',
    },
    rowContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      paddingHorizontal: 15,
      height: hp('4%'),
      alignItems: 'center',
    },
    round: {
      backgroundColor: GRAY_DARK,
      height: 30,
      width: 34,
      borderRadius: 16,
      justifyContent: 'center',
      alignItems: 'center',
    },
    selectedWhite: {
      backgroundColor: theme.PRIMARY_TEXT_COLOR,
      height: 24,
      width: 24,
      borderRadius: 12,
    },
    center: { justifyContent: 'center', alignItems: 'center' },


  });
