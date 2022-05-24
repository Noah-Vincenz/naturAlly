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

export function ClosingActiveGoals({ navigation }) {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);
  // "summaryGoals":{
  //   "headingText":"My active goals",
  //   "textHeadingOne":"Secure future:",
  //   "textHeadingTwo":"Future family:"
  // }
  return (
    <View style={styles.safeArea}>
      <ScrollView style={{marginBottom:hp('1%')}}>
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
                percentValue="100"
                percentTitle="Safe"
              />
            </View>
            <View style={{ width: wp("43%") }}>
              <SpinnerBarCard
                statusText="7500€"
                savingContributionText="700€"
                percentValue="75"
                percentTitle="Property"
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
        
        
        <View style={styles.headingTextContainer2}>
          <Text style={styles.headingText2}>Overall view:</Text>
        </View>
        <View style={styles.buttonsContainer}>
           
          <TouchableOpacity style={styles.innerButtonRow}>
            <View style={styles.innerButtonRow1}>
             <Text style={styles.btnText1}>Goals - Property & Pension </Text>
            </View>
            <View style={styles.innerButtonRow2}>
              <Text style={styles.btnText2}>665€</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.innerButtonRow}>
            <View style={styles.innerButtonRow1}>
             <Text style={styles.btnText1}>Primarily property</Text>
            </View>
            <View style={styles.innerButtonRow2}>
              <Text style={styles.btnText2}>665€</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.innerButtonRow}>
            <View style={styles.innerButtonRow1}>
             <Text style={styles.btnText1}>Pension priority</Text>
            </View>
            <View style={styles.innerButtonRow2}>
              <Text style={styles.btnText2}>665€</Text>
            </View>
          </TouchableOpacity>
          </View>

          <View style={styles.buttonContainer}>
          <Button
            backgroundColor={PINK}
            btnTitle="IMPLEMENT NOW"
            navigation={navigation}
            // onPressData={() =>
            //   !cardCheckBoxContent ? handleContinue() : handleDone()
            // }
            btnTextColor={theme.PRIMARY_TEXT_COLOR}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
          />
         </View>

      </ScrollView>
    </View>
  );
}


