import React, { useState } from "react";
import { View, Image, Text, TouchableOpacity } from "react-native";
import {
  RED_GOALS_DARK,
  WHITE_DARK,
  BLACK,
  GREY_MEDIUM,
} from "resources/styles/colours";
import CircularProgress from "react-native-circular-progress-indicator";
import {
  FONT_SIZE_STANDARD_SMALL_1,
  FONT_SIZE_EXTRA_SMALL,
  BORDER_RADIUS_4,
} from "resources/styles/typography";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./style";

const SpinnerBarCard = ({
  statusText,
  savingContributionText,
  percentValue,
  percentTitle,
  data,
  onSpinnerPress
}) => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);
  return (
    <View style={styles.cardContainer}>
      <TouchableOpacity style={styles.CircularBarContainer} onPress={onSpinnerPress}>
        <CircularProgress
          value={data.data[0]*100}
          valueSuffix={"%"}
          radius={BORDER_RADIUS_4}
          duration={2000}
          progressValueColor={theme.PRIMARY_TEXT_COLOR}
          maxValue={100}
          title={percentTitle}
          titleColor={theme.SECONDARY_TEXT_COLOR}
          titleStyle={{
            fontSize: FONT_SIZE_EXTRA_SMALL,
            position:'relative',
            top:-hp('1.4%')
          }}
          progressValueStyle={{
            color: RED_GOALS_DARK,
          }}
          activeStrokeColor={RED_GOALS_DARK}
          inActiveStrokeColor={theme.BLACK}
          progressValueFontSize={FONT_SIZE_STANDARD_SMALL_1}
          activeStrokeWidth={6}
          inActiveStrokeWidth={6}
        />
      </TouchableOpacity>
      <TouchableOpacity style={styles.innerContainerOne}>
        <View style={styles.innerOne}>
          <Text style={styles.innerTextOne}>{t('spinnerBarCard.statusText')}</Text>
        </View>
        <View style={styles.innerTwo}>
          <Text style={styles.innerTextTwo}>{statusText}</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity style={styles.innerContainerTwo}>
        <View style={styles.innerOne}>
          <Text style={styles.innerTextOne}>{t('spinnerBarCard.savingContributionText')}</Text>
        </View>
        <View style={styles.innerTwo}>
          <Text style={styles.innerTextTwo}>{savingContributionText}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default SpinnerBarCard;
