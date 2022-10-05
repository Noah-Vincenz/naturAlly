import React from 'react';
import {useTranslation} from 'react-i18next';
import {View, Text, Dimensions, TouchableOpacity} from 'react-native';
import {ProgressChart} from 'react-native-chart-kit';
import {useSelector} from 'react-redux';
import {GREY_DARK_EXTRA} from '../../../../../resources/styles/colours';
import {getStyles} from './styles';

export const GoalsProgressChart = ({data, onPress, title}) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const {t} = useTranslation();
  return (
    <View style={styles.mainContainer}>
      <ProgressChart
        data={data}
        width={Dimensions.get('window').width / 3}
        height={Dimensions.get('window').width / 3}
        strokeWidth={7}
        radius={50}
        style={{
          backgroundColor: 'red',
          width: Dimensions.get('window').width / 3,
        }}
        withCustomBarColorFromData={true}
        chartConfig={{
          backgroundColor: 'transparent',
          backgroundGradientFrom: GREY_DARK_EXTRA,
          backgroundGradientTo: GREY_DARK_EXTRA,
          decimalPlaces: 2, // optional, defaults to 2dp
          color: () => theme.BLACK,
          style: {},
        }}
        hasLegend={false}
        hideLegend={true}
      />
      <Text style={styles.percentageText}>{`${data.data[0] * 100}%`}</Text>
      {title ? (
        <Text style={[styles.textColor, {left: title.length && title.length > 5 ? '38%' : '43%'}]}>{`\n${title}`}</Text>
      ) : (
        <Text style={[styles.textColor, {left: '43%'}]}>{`\n${t(
          'Goals.Screens.Safe',
        )}`}</Text>
      )}
      <TouchableOpacity onPress={() => onPress()} style={styles.infoIcon}>
        <Text style={styles.infoText}>i</Text>
      </TouchableOpacity>
    </View>
  );
};
