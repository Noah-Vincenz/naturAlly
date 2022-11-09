import {
  View,
  Text,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, {useState} from 'react';
import {useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_SMALL_15,
  FONT_SIZE_SMALL_16,
} from '../../resources/styles/typography';
import {FONT_FAMILY_NETTO_PRO} from '../../resources/styles/fontfamily';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  GRAY_BLACK,
  GRAY_DARK,
  GREEN_DARK,
  GREEN_SUCCESS,
  GREY_DARK_EXTRA,
  GREY_EXTRA_DARK,
  GREY_EXTRA_DARK_1,
  GREY_MEDIUM,
  RED_ERROR,
  WHITE_DARK,
} from '../../resources/styles/colours';
import Icon from 'react-native-vector-icons/Ionicons';
import {LineChart} from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;
export default function InvestmentDetails({route}) {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const {t} = useTranslation();
  const {assetInvestmentData} = route.params;

  const performanceData = [
    {
      label: 'PastWeek',
      value: '-11%',
      isProfit: false,
    },
    {
      label: 'PastMonth',
      value: '-5%',
      isProfit: false,
    },
    {
      label: 'PastYear',
      value: '+2%',
      isProfit: true,
    },
  ];

  const chartData = {
    datasets: [
      {
        data: [
          Math.random() * 100,
          Math.random() * 100,
          Math.random() * 100,
          Math.random() * 100,
          Math.random() * 100,
          Math.random() * 100,
        ],
        color: (opacity = 1) => `rgba(104, 170, 109, 1)`,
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

  const labelChartData = [
    {rangeTime: '1H', isSelected: true},
    {rangeTime: '1D', isSelected: false},
    {rangeTime: '1W', isSelected: false},
    {rangeTime: '1M', isSelected: false},
    {rangeTime: '1Y', isSelected: false},
    {rangeTime: 'All', isSelected: false},
  ];

  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <ScrollView style={{flexGrow: 1}}>
      <View style={[styles.block, styles.alignment]}>
        <View style={{flexDirection: 'row', flex: 1}}>
          <View style={{flex: 0.25, alignItems: 'center'}}>
            <View style={styles.round}>
              <Text style={[styles.label, {fontSize: 12}]}>
                {assetInvestmentData.shortName}
              </Text>
            </View>
          </View>
          <View style={{flex: 0.55}}>
            <Text style={[styles.label, {marginTop: 4}]}>
              {assetInvestmentData.longName}
            </Text>
            <Text style={[styles.labelText, {marginTop: 10}]}>
              {assetInvestmentData.value1}
            </Text>
            <Text style={styles.labelText}>{assetInvestmentData.value2}</Text>
          </View>
          <View style={{flex: 0.2, alignItems: 'center', flexDirection: 'row'}}>
            <Text
              style={[
                styles.label,
                {
                  color: assetInvestmentData.isProfit
                    ? GREEN_SUCCESS
                    : RED_ERROR,
                },
              ]}>
              {assetInvestmentData.netProfit}
            </Text>
            {assetInvestmentData.isProfit ? (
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
      </View>

      <View style={{marginHorizontal: wp('3%')}}>
        <LineChart
          data={chartData}
          transparent
          //   decorator={() => {
          //     return (
          //       <View>
          //         <Text style={{color: 'red'}}>abcd</Text>
          //       </View>
          //     );
          //   }}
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
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          {labelChartData.map((item, index) => (
            <TouchableOpacity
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
                    ? {color: theme.PRIMARY_BACKGROUND_COLOR}
                    : null,
                ]}>
                {item.rangeTime}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.label, styles.marginAbove]}>{t('Finances.Performance')}</Text>

        {performanceData.map((item, index, arr) => {
          const lastElement = arr.length - 1 == index;
          return (
            <View key={index}>
              <View style={styles.rowContainer}>
                <Text style={styles.smallLabel}>{t(`Finances.${item.label}`)}</Text>
                <View style={{flexDirection: 'row'}}>
                  <Text
                    style={[
                      styles.smallLabel,
                      {color: item.isProfit ? GREEN_SUCCESS : RED_ERROR},
                    ]}>
                    {item.value}
                  </Text>
                  <Text
                    style={[
                      styles.smallLabel,
                      {color: item.isProfit ? GREEN_SUCCESS : RED_ERROR},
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
                <View style={{borderBottomWidth: 1, borderColor: GRAY_BLACK}} />
              )}
            </View>
          );
        })}

        <Text style={[styles.label, {marginTop: hp('1%')}]}>{t('Finances.MarketStats')}</Text>
        <View style={styles.rowContainer}>
          <Text style={styles.smallLabel}>{t('Finances.MarketCap')}</Text>
          <Text style={[styles.smallLabel]}>{'459 billion €'}</Text>
        </View>
        <View style={{borderBottomWidth: 1, borderColor: GRAY_BLACK}} />
        <View style={styles.rowContainer}>
          <Text style={styles.smallLabel}>{t('Finances.Volume')}</Text>
          <Text style={[styles.smallLabel]}>{'24 billion €'}</Text>
        </View>
      </View>
    </ScrollView>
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
      backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      borderRadius: 10,
      marginVertical: hp('1.5%'),
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: GREY_EXTRA_DARK_1,
    },
    labelText: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.SECONDARY_TEXT_COLOR,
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
      backgroundColor: theme.GRAY_SECONDARY,
      height: 30,
      width: 34,
      borderRadius: 16,
      justifyContent: 'center',
      alignItems: 'center',
    },
    alignment: {
      paddingVertical: 15,
      marginTop: hp('3%'),
      marginHorizontal: wp('3%'),
    },
    marginAbove: {
      marginTop: hp('2%'),
    },
    selectedWhite: {
      backgroundColor: theme.PRIMARY_TEXT_COLOR,
      height: 24,
      width: 24,
      borderRadius: 12,
    },
    center: {justifyContent: 'center', alignItems: 'center'},
  });
