import {View, Text} from 'react-native';
import React, { useState } from 'react';
import {getStyles} from '../styles';
import {useSelector} from 'react-redux';
import {Slider} from '@miblanchard/react-native-slider';
import {formatAmount} from 'src/util/HelperFunctions';
import { GREY_DARK_EXTRA_1 } from '../../../../../resources/styles/colours';
import { useTranslation } from 'react-i18next';


export default function SliderComponent({
  minimumValue,
  maximumValue,
  step,
  onSlidingComplete,
}) {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const [income, setNetIncome] = useState(3600);
  const {t} = useTranslation();

  return (
    <View>
      <View style={styles.rawContainer}>
        <Text style={styles.textLabel}>{t('Goals.Status.netIncome')}</Text>
        <Text style={styles.textLabel}>
          {formatAmount(Number(income)) + '€'}
        </Text>
      </View>
      <View style={styles.sliderView}>
        <Slider
          value={income}
          onValueChange={sliderPosition => {
            setNetIncome(sliderPosition);
          }}
          onSlidingComplete={sliderValue => {
            onSlidingComplete(sliderValue)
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
