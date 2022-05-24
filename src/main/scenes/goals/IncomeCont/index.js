import React, { useState } from "react";
import { Text, View, Image, TouchableOpacity, ScrollView } from "react-native";
import RangeSliderCard from "../../components/RangeSliderCard";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  WHITE_DARK,
  GREY_MEDIUM,
  GREY_DARK,
  PINK,
} from "resources/styles/colours";
import {
  BORDER_RADIUS_1,
  FONT_SIZE_SMALL,
} from "resources/styles/typography";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import Button from "../../components/Button";

import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./style";

export function IncomeCont({ navigation }) {
  const [dropDown1, setDropDown1] = useState(false);
  const [dropDown2, setDropDown2] = useState(false);

  const [dropDown3, setDropDown3] = useState(false);
  const [dropDown4, setDropDown4] = useState(false);

  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);

  return (
    <View style={styles.safeArea}>
      <ScrollView style={{ marginBottom: hp("2%") }}>
        <View style={styles.headingTextContainer}>
          <Text style={styles.headingText}>Net income p.m.</Text>
        </View>
        <View style={styles.ProgressiveBarContainer}>
          <RangeSliderCard from={3500} to={7000} />
        </View>
        <View style={[styles.headingTextContainer, { marginTop: hp("3%") }]}>
          <Text style={styles.headingText}>My assets</Text>
        </View>

        <TouchableOpacity
          style={styles.dropDownBtnContainer}
          onPress={() => setDropDown1(!dropDown1)}
        >
          <View>
            <Text style={styles.Text1}>Liquid Assets (SRRI 1)</Text>
            <Text style={styles.Text2}>10.000</Text>
          </View>
          <View>
            {dropDown1 ? (
              <Image
                source={require("resources/img/down-arrow-icon.png")}
                style={styles.downArrowIcon}
              />
            ) : (
              <Image
                source={require("resources/img/right-arrow-icon.png")}
                style={styles.rightArrowIcon}
              />
            )}
          </View>
        </TouchableOpacity>
        {dropDown1 ? (
          <View style={styles.dropDownContentContainer}>
            <View style={styles.ParagraphContainer}>
              <Text style={styles.paragraphText}>
                Your accounts are already included because you have approved our
                open banking access. Alternatively, you can enter it yourself:
                current accounts, savings accounts, fixed deposits and also your
                short-term liabilities such as overdrafts, credit cards or
                short-term loans from family or friends.
              </Text>
            </View>
            <TouchableOpacity
              style={[
                styles.innerDropdownContainer,
                dropDown2
                  ? null
                  : {
                      borderBottomLeftRadius: BORDER_RADIUS_1,
                      borderBottomRightRadius: BORDER_RADIUS_1,
                    },
              ]}
              onPress={() => setDropDown2(!dropDown2)}
            >
              <View style={styles.cashText}>
                <Text style={styles.Text1}>Current Account</Text>
              </View>
              <View style={{ justifyContent: "center" }}>
                {dropDown2 ? (
                  <Image
                    source={require("resources/img/down-arrow-icon.png")}
                    style={styles.downArrowIcon}
                  />
                ) : (
                  <Image
                    source={require("resources/img/right-arrow-icon.png")}
                    style={styles.rightArrowIcon}
                  />
                )}
              </View>
            </TouchableOpacity>

            {dropDown2 ? (
              <View style={styles.innerDropDownContentContainer}>
                <View style={styles.innerDropDownView1}>
                  <View style={styles.descriptionContainer}>
                    <Text
                      style={{
                        color: theme.PRIMARY_TEXT_COLOR,
                        opacity: 0.6,
                      }}
                    >
                      Description
                    </Text>
                  </View>
                  <View style={styles.priceContainer}>
                    <Text
                      style={{
                        textAlign: "right",
                        color: theme.PRIMARY_TEXT_COLOR,
                        opacity: 0.6,
                      }}
                    >
                      10.000
                    </Text>
                  </View>
                </View>
                <View style={styles.innerDropDownView2}>
                  <TouchableOpacity style={{ alignSelf: "center" }}>
                    <Text style={{ color: theme.PRIMARY_TEXT_COLOR }}>REMOVE ELEMENT</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : null}
            <TouchableOpacity style={styles.cashContainer}>
              <View style={{ justifyContent: "center" }}>
                <Text style={{ color: theme.PRIMARY_TEXT_COLOR }}>Cash</Text>
              </View>
              <View>
                <Image
                  source={require("resources/img/right-arrow-icon.png")}
                  style={styles.rightArrowIcon}
                />
              </View>
            </TouchableOpacity>
            <View style={styles.buttonContainer}>
              <Button
                backgroundColor={PINK}
                btnTitle="ADD ANOTHER ELEMENT"
                navigation={navigation}
                //onPressData={addInput}
                btnTextColor={theme.PRIMARY_TEXT_COLOR}
                fontSize={FONT_SIZE_SMALL}
                fontFamily={FONT_FAMILY_NETTO_PRO}
                showIcon={true}
              />
            </View>
          </View>
        ) : null}

        <TouchableOpacity
          style={styles.dropDownBtnContainer}
          onPress={() => setDropDown3(!dropDown3)}
        >
          <View>
            <Text style={styles.Text1}>Available Assets (SRRI 2)</Text>
            <Text style={styles.Text2}>0€</Text>
          </View>
          <View>
            {dropDown3 ? (
              <Image
                source={require("resources/img/down-arrow-icon.png")}
                style={styles.downArrowIcon}
              />
            ) : (
              <Image
                source={require("resources/img/right-arrow-icon.png")}
                style={styles.rightArrowIcon}
              />
            )}
          </View>
        </TouchableOpacity>
        {dropDown3 ? (
          <View style={styles.dropDownContentContainer}>
            <View style={styles.ParagraphContainer}>
              <Text style={styles.paragraphText}>
                Your accounts are already included because you have approved our
                open banking access. Alternatively, you can enter it yourself:
                current accounts, savings accounts, fixed deposits and also your
                short-term liabilities such as overdrafts, credit cards or
                short-term loans from family or friends.
              </Text>
            </View>
            <TouchableOpacity
              style={[
                styles.innerDropdownContainer,
                dropDown4
                  ? null
                  : {
                      borderBottomLeftRadius: BORDER_RADIUS_1,
                      borderBottomRightRadius: BORDER_RADIUS_1,
                    },
              ]}
              onPress={() => setDropDown4(!dropDown4)}
            >
              <View style={styles.cashText}>
                <Text style={styles.Text1}>Current Account</Text>
              </View>
              <View style={{ justifyContent: "center" }}>
                {dropDown4 ? (
                  <Image
                    source={require("resources/img/down-arrow-icon.png")}
                    style={styles.downArrowIcon}
                  />
                ) : (
                  <Image
                    source={require("resources/img/right-arrow-icon.png")}
                    style={styles.rightArrowIcon}
                  />
                )}
              </View>
            </TouchableOpacity>

            {dropDown4 ? (
              <View style={styles.innerDropDownContentContainer}>
                <View style={styles.innerDropDownView1}>
                  <View style={styles.descriptionContainer}>
                    <Text
                      style={{
                        color: theme.PRIMARY_TEXT_COLOR,
                        opacity: 0.6,
                      }}
                    >
                      Description
                    </Text>
                  </View>
                  <View style={styles.priceContainer}>
                    <Text
                      style={{
                        textAlign: "right",
                        color: theme.PRIMARY_TEXT_COLOR,
                        opacity: 0.6,
                      }}
                    >
                      10.000
                    </Text>
                  </View>
                </View>
                <View style={styles.innerDropDownView2}>
                  <TouchableOpacity style={{ alignSelf: "center" }}>
                    <Text style={{ color: theme.PRIMARY_TEXT_COLOR }}>REMOVE ELEMENT</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : null}
            <TouchableOpacity style={styles.cashContainer}>
              <View style={{ justifyContent: "center" }}>
                <Text style={{ color: theme.PRIMARY_TEXT_COLOR }}>Cash</Text>
              </View>
              <View>
                <Image
                  source={require("resources/img/right-arrow-icon.png")}
                  style={styles.rightArrowIcon}
                />
              </View>
            </TouchableOpacity>
            <View style={styles.buttonContainer}>
              <Button
                backgroundColor={PINK}
                btnTitle="ADD ANOTHER ELEMENT"
                navigation={navigation}
                //onPressData={addInput}
                btnTextColor={theme.PRIMARY_TEXT_COLOR}
                fontSize={FONT_SIZE_SMALL}
                fontFamily={FONT_FAMILY_NETTO_PRO}
                showIcon={true}
              />
            </View>
          </View>
        ) : null}
        <TouchableOpacity onPress={()=>navigation.navigate("SavingPlans")} style={{backgroundColor:'grey',alignSelf:'center'}}>
          <Text>next</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

