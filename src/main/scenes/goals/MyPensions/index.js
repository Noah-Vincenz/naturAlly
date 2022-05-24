import React, { useState } from "react";
import { Text, View, Image, ScrollView } from "react-native";
import RangeSliderCard from "../../components/RangeSliderCard";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { WHITE_DARK, PINK } from "resources/styles/colours";
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
} from "resources/styles/typography";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import Button from "../../components/Button";
import CheckboxSmallCard from "../../components/CheckboxCard/CheckboxSmallCard";

import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./style";

export function MyPensions({ navigation }) {
  const options1 = [
    { label: "val1", value: "Yes" },
    { label: "val2", value: "No" },
  ];
  const [checked, setChecked] = useState("");
  const [cardCheckBoxContent, showCardCheckBoxContent] = useState(false);
  const [rangeTextData, setrangeTextData] = useState([
    {
      rangeTextKey: "Days to the destination",
      rangeTextValue: "3434",
    },
    {
      rangeTextKey: "Daily savings rate",
      rangeTextValue: "0.88€",
    },
    {
      rangeTextKey: "Monthly savings rate",
      rangeTextValue: "331€",
    },
    {
      rangeTextKey: "Expected pension monthly ",
      rangeTextValue: "781.25€",
    },
    {
      rangeTextKey: "Expected pension value ",
      rangeTextValue: "50.00€",
    },
  ]);

  const handleContinue = () => {
    console.log("continue button pressed");
    showCardCheckBoxContent(true);
  };
  const handleDone = () => {
    console.log("done button pressed");
    navigation.navigate("MyPensions");
  };

  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);

  return (
    <View style={[styles.safeArea]}>
      <ScrollView style={{ marginBottom: hp("3%"), marginTop: hp("1%") }}>
        {!cardCheckBoxContent ? (
          <>
            <View style={[styles.headingRow, { marginTop: hp("3%") }]}>
              <View style={{ justifyContent: "center" }}>
                <Text
                  style={{
                    color: theme.PRIMARY_TEXT_COLOR,
                    fontSize: FONT_SIZE_SMALL,
                  }}
                >
                  Pension commencement
                </Text>
              </View>
              <View style={styles.textImageContainer}>
                <View style={{ alignSelf: "center" }}>
                  <Text
                    style={{ color: PINK, fontSize: FONT_SIZE_EXTRA_SMALL }}
                  >
                    21-08-2037
                  </Text>
                </View>
                <View style={{ alignSelf: "center" }}>
                  <Image
                    source={require("resources/img/down-arrow-icon.png")}
                    style={{
                      width: wp("7%"),
                      height: wp("7%"),
                    }}
                  />
                </View>
              </View>
            </View>
            <View style={styles.contentContainer}>
              {rangeTextData.map((item, index) => (
                <View key={index} style={styles.ProgressiveBarContainer}>
                  <RangeSliderCard
                    rangeTextKey={item.rangeTextKey}
                    rangeTextValue={item.rangeTextValue}
                  />
                </View>
              ))}
            </View>
            <View style={styles.linkTextContainer}>
              <Text style={styles.linkText}>
                Perfect! Your decision for your pension
              </Text>
            </View>
          </>
        ) : (
          <View style={styles.contentContainer}>
            <View style={styles.paragraphContainer}>
              <Text style={styles.paragraphText}>
                You have updated your pension target. Your savings plan has been
                set up automatically and your virtual pocket has been filled
                automatically. Nothing stands in the way of your next dream.
              </Text>
            </View>
            <View style={styles.headingContainerNew}>
              <Text style={styles.headingTextNew}>
                Existing Pensions - Savings contracts
              </Text>
            </View>
            <View style={styles.cardCheckBoxContainer}>
              <View style={{ width: wp("44%") }}>
                <CheckboxSmallCard
                  radioProps={options1}
                  onSelect={(val) => setChecked(val)}
                  cardContent="Continue as before?"
                />
              </View>
              <View style={{ width: wp("44%") }}>
                <CheckboxSmallCard
                  radioProps={options1}
                  onSelect={(val) => setChecked(val)}
                  cardContent="Instead in depot?"
                />
              </View>
            </View>
          </View>
        )}
        <View style={styles.buttonContainer}>
          <Button
            backgroundColor={PINK}
            btnTitle={!cardCheckBoxContent ? "CONTINUE" : "DONE"}
            navigation={navigation}
            onPressData={() =>
              !cardCheckBoxContent ? handleContinue() : handleDone()
            }
            btnTextColor={theme.PRIMARY_TEXT_COLOR}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
          />
        </View>
      </ScrollView>
    </View>
  );
}
