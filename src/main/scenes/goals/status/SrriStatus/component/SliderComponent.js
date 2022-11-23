import {View, Text} from 'react-native';
import React, {useState} from 'react';
import {getStyles} from '../styles';
import {useDispatch, useSelector} from 'react-redux';
import {Slider} from '@miblanchard/react-native-slider';
import {formatAmount} from 'src/util/HelperFunctions';
import {GREY_DARK_EXTRA_1} from '../../../../../resources/styles/colours';
import {useTranslation} from 'react-i18next';
import {getGoalNetIncome} from '../../../../../state/goal/action-creator';

export default function SliderComponent({
  minimumValue,
  maximumValue,
  step,
  onSlidingComplete,
  goalNetIncome,
}) {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const [income, setNetIncome] = useState(goalNetIncome);
  const {t} = useTranslation();
  const dispatch = useDispatch();

  return (
    <View>
      <View style={styles.rawContainer}>
        <Text style={styles.textLabel}>{t('Goals.Status.netIncome')}</Text>
        <Text style={styles.textLabel}>
          {formatAmount(Number(goalNetIncome)) + '€'}
        </Text>
      </View>
      <View style={styles.sliderView}>
        <Slider
          value={goalNetIncome}
          onSlidingComplete={sliderValue => {
            console.log('sliderValue', sliderValue[0]);
            dispatch(getGoalNetIncome(sliderValue[0], result => {}));
            onSlidingComplete(sliderValue);
          }}
          minimumValue={minimumValue}
          maximumValue={maximumValue}
          maximumTrackTintColor={theme.TERTIARY_BACKGROUND_COLOR}
          minimumTrackTintColor={theme.RED_MARS}
          thumbTintColor={theme.RED_MARS}
          step={step}
          trackStyle={{height: 8, borderRadius: 6}}
          thumbStyle={styles.sliderThumbStyle}
        />
      </View>
    </View>
  );
}
