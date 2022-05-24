import React, { useState } from "react";
import { Text, View, ScrollView, TouchableOpacity } from "react-native";

import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./style";

import CheckboxSmallCard from "../../components/CheckboxCard/CheckboxSmallCard";
import Button from "../../components/Button";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { WHITE_DARK, PINK } from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { FONT_SIZE_SMALL } from "resources/styles/typography";
import SpinnerBarCard from "../../components/SpinnerBarCard";
import { SafeAreaView } from "react-native-safe-area-context";

export function ActiveGoals({ navigation }) {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);

  return (
    <View style={styles.safeArea}>
      <ScrollView>
        <View style={styles.headingTextContainer}>
          <Text style={styles.headingText}>{t('Goals.summaryGoals.headingText')}</Text>
        </View>
        <View style={styles.cardHeadingContainer}>
          <Text style={{ color: theme.PRIMARY_TEXT_COLOR }}>{t('Goals.summaryGoals.textHeadingOne')}</Text>
        </View>
        <View style={styles.spinnerCardContainer}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <View style={{ width: wp("43%") }}>
              <SpinnerBarCard
                statusText="7500€"
                savingContributionText="700€"
                percentValue="75"
                percentTitle="Property"
              />
            </View>
            <View style={{ width: wp("43%") }}>
              <SpinnerBarCard
                statusText="7500€"
                savingContributionText="700€"
                percentValue="75"
                percentTitle="Pension"
              />
            </View>
          </View>
        </View>
        <View style={[styles.cardHeadingContainer, { marginTop: hp("4%") }]}>
          <Text style={{ color: theme.PRIMARY_TEXT_COLOR }}>{t('Goals.summaryGoals.textHeadingTwo')}</Text>
        </View>
        <View style={styles.spinnerCardContainer}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <View style={{ width: wp("43%") }}>
              <SpinnerBarCard
                statusText="7500€"
                savingContributionText="700€"
                percentValue="35"
                percentTitle="Moritz"
              />
            </View>
          </View>
        </View>
        <TouchableOpacity onPress={()=>navigation.navigate('MyFamily')} style={{backgroundColor:'grey',alignSelf:'center'}}><Text>next</Text></TouchableOpacity>
        <View style={{ marginTop: hp("2%") }}></View>
      </ScrollView>
    </View>
  );
}


