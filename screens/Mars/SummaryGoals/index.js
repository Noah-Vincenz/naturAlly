import React, { useState } from "react";
import { Text, View, ScrollView } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { styles } from "./style";
import Header from "../../../components/Header";
import CheckboxSmallCard from "../../../components/CheckboxCard/CheckboxSmallCard";
import Button from "../../../components/Button";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { WHITE_DARK, PINK } from "../../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../../resources/styles/fontFamily";
import { FONT_SIZE_SMALL } from "../../../resources/styles/typography";
import SpinnerBarCard from "../../../components/SpinnerBarCard";

function SummaryGoals({ navigation }) {
  return (
    <View style={styles.safeArea}>
      <ScrollView>
        <View style={styles.headerContainer}>
          <Header textData="Goals" showLogo={true} />
        </View>
        <View style={styles.headingTextContainer}>
          <Text style={styles.headingText}>My active goals</Text>
        </View>
        <View style={styles.cardHeadingContainer}>
          <Text style={{ color: WHITE_DARK }}>Secure future:</Text>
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
          <Text style={{ color: WHITE_DARK }}>Future family:</Text>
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
        <View style={{ marginTop: hp("2%") }}></View>
      </ScrollView>
    </View>
  );
}

export default SummaryGoals;
