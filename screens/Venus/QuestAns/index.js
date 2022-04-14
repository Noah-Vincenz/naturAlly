import React, { useState } from "react";
import {
  Text,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { styles } from "./style";
import Header from "../../../components/Header";
import CheckedTask from "../../../components/CheckedTask";
import Button from "../../../components/Button";
import { RadioButton } from "react-native-paper";

const iconYellowChecked = require("../../../assets/images/checked_yellow.png");
const blackIconUnchecked = require("../../../assets/images/black_unchecked.png");
const blackIconChecked = require("../../../assets/images/black_checked.png");
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  BORDER_RADIUS_1,
  FONT_SIZE_SMALL,
} from "../../../resources/styles/typography";
import { 
  BLACK,
  DARK_1,
  DARK_2,
  DARK_3,
  GREY_EXTRA_DARK_1,
  WHITE_DARK,
  YELLOW,
  GREY_DARK
} from "../../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../../resources/styles/fontFamily";


function QuestAns({ navigation }) {
  const [checked, setChecked] = useState(false);
  const [checked1, setChecked1] = useState(false);
  const [checked2, setChecked2] = useState(false);
  const [checked3, setChecked3] = useState(false);
  const [riskBearingIncome, setRiskBearingIncome] = useState(true);
  const [riskBearingAssets, setRiskBearingAssets] = useState(false);
  const [LineOne, setLineOne] = useState(GREY_DARK); //grey
  const [LineTwo, setLineTwo] = useState(GREY_DARK);
  const [LineThree, setLineThree] = useState(GREY_DARK);
  const [icon1, setIcon1] = useState(iconYellowChecked);
  const [icon2, setIcon2] = useState(blackIconUnchecked);
  const [icon3, setIcon3] = useState(blackIconUnchecked);

  const handlePressNext = () => {
    setLineOne(YELLOW); //yellow
    setIcon1(blackIconChecked);
    setIcon2(iconYellowChecked);
    setRiskBearingIncome(false);
    setRiskBearingAssets(true);
  };

  return (
    <View style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <Header textData="Risk" showBackIcon={true} />
      </View>
      <View style={styles.headingTextContainer}>
        <Text style={styles.textOne}>
          Complete your Risk profile and participate in{"\n"}the
        </Text>
        <Text style={styles.textTwo}>Education, Knowledge & Experience</Text>
      </View>
      <View style={styles.checkboxContainer}>
        <CheckedTask
          LineOne={LineOne}
          LineTwo={LineTwo}
          LineThree={LineThree}
          iconOne={icon1}
          iconTwo={icon2}
          iconThree={icon3}
        />
      </View>
      <View style={styles.headingTextContainerTwo}>
        {riskBearingIncome ? (
          <Text style={styles.headingText}>
            1. Risk-bearing capacity Income
          </Text>
        ) : (
          <Text style={styles.headingText}>
            2. Risk-bearing capacity Assets
          </Text>
        )}
      </View>
      <LinearGradient
        colors={[DARK_1,DARK_2, DARK_3]}
        style={{
          width: wp('90%'),
          alignSelf: "center",
          marginTop: hp('2%'),
          padding: wp('3%'),
          borderRadius: BORDER_RADIUS_1,
        }}
      >
        {riskBearingIncome ? (
          <>
            <View style={styles.innerTextHeadingContainer}>
              <Text style={styles.innerTextHeading}>
                Lorem ipsum dolor sit amet, consectetur{"\n"}adipiscing elit?
              </Text>
            </View>
            <View style={styles.Textcheckboxcontainer}>
              <View>
                <RadioButton
                  value="first"
                  status={checked ? "checked" : "unchecked"}
                  onPress={() => setChecked(!checked)}
                  color={WHITE_DARK}
                  uncheckedColor={GREY_DARK}
                />
              </View>
              <View style={{ justifyContent: "center", width: wp('80%')}}>
                <Text style={styles.checkboxText}>No degree</Text>
              </View>
            </View>
            <View style={styles.Textcheckboxcontainer}>
              <View>
                <RadioButton
                  value="first"
                  status={checked1 ? "checked" : "unchecked"}
                  onPress={() => setChecked1(!checked1)}
                  color={WHITE_DARK}
                  uncheckedColor={GREY_DARK}
                />
              </View>
              <View style={{ justifyContent: "center", width: wp('80%') }}>
                <Text style={styles.checkboxText}>
                  School-leaving qualification / University entrance
                  qualification
                </Text>
              </View>
            </View>
            <View style={styles.Textcheckboxcontainer}>
              <View>
                <RadioButton
                  value="first"
                  status={checked2 ? "checked" : "unchecked"}
                  onPress={() => setChecked2(!checked2)}
                  color={WHITE_DARK}
                  uncheckedColor={GREY_DARK}
                />
              </View>
              <View style={{ justifyContent: "center", width: wp('80%') }}>
                <Text style={styles.checkboxText}>Study</Text>
              </View>
            </View>
            <View
              style={[styles.Textcheckboxcontainer, { borderBottomWidth: 0 }]}
            >
              <View>
                <RadioButton
                  value="first"
                  status={checked3 ? "checked" : "unchecked"}
                  onPress={() => setChecked3(!checked3)}
                  color={WHITE_DARK}
                  uncheckedColor={GREY_DARK}
                />
              </View>
              <View style={{ justifyContent: "center", width: wp('80%') }}>
                <Text style={styles.checkboxText}>Promotion</Text>
              </View>
            </View>
          </>
        ) : null}
        {riskBearingAssets ? (
          <>
            <View style={styles.innerTextHeadingContainer}>
              <Text style={styles.innerTextHeading}>
                Lorem ipsum dolor sit amet, consectetur{"\n"}adipiscing elit?
              </Text>
            </View>
            <View style={styles.Textcheckboxcontainer}>
              <View>
                <RadioButton
                  value="first"
                  status={checked ? "checked" : "unchecked"}
                  onPress={() => setChecked(!checked)}
                  color={WHITE_DARK}
                  uncheckedColor={GREY_DARK}
                />
              </View>
              <View style={{ justifyContent: "center", width: wp('80%') }}>
                <Text style={styles.checkboxText}>No degree</Text>
              </View>
            </View>
            <View style={styles.Textcheckboxcontainer}>
              <View>
                <RadioButton
                  value="first"
                  status={checked1 ? "checked" : "unchecked"}
                  onPress={() => setChecked1(!checked1)}
                  color={WHITE_DARK}
                  uncheckedColor={GREY_DARK}
                />
              </View>
              <View style={{ justifyContent: "center", width: wp('80%') }}>
                <Text style={styles.checkboxText}>
                  School-leaving qualification / University entrance
                  qualification
                </Text>
              </View>
            </View>
            <View style={styles.Textcheckboxcontainer}>
              <View>
                <RadioButton
                  value="first"
                  status={checked2 ? "checked" : "unchecked"}
                  onPress={() => setChecked2(!checked2)}
                  color={WHITE_DARK}
                  uncheckedColor={GREY_DARK}
                />
              </View>
              <View style={{ justifyContent: "center", width: wp('80%')}}>
                <Text style={styles.checkboxText}>Study</Text>
              </View>
            </View>
            <View
              style={[styles.Textcheckboxcontainer, { borderBottomWidth: 0 }]}
            >
              <View>
                <RadioButton
                  value="first"
                  status={checked3 ? "checked" : "unchecked"}
                  onPress={() => setChecked3(!checked3)}
                  color={WHITE_DARK}
                  uncheckedColor={GREY_DARK}
                />
              </View>
              <View style={{ justifyContent: "center", width: wp('80%') }}>
                <Text style={styles.checkboxText}>Promotion</Text>
              </View>
            </View>
          </>
        ) : null}
      </LinearGradient>
      <View
        style={
          riskBearingAssets
            ? [styles.buttonContainer, { justifyContent: "space-between" }]
            : styles.buttonContainer
        }
      >
        {riskBearingAssets ? (
          <View style={styles.buttonInnerContainer}>
            <Button
              backgroundColor={GREY_EXTRA_DARK_1}
              btnTitle="BACK"
              navigation={navigation}
              //onPressData={handlePressNext}
              btnTextColor={WHITE_DARK}
              fontSize={FONT_SIZE_SMALL}
              fontFamily={FONT_FAMILY_NETTO_PRO}
            />
          </View>
        ) : null}
        <View style={styles.buttonInnerContainer}>
          <Button
            backgroundColor={YELLOW}
            btnTitle="NEXT"
            navigation={navigation}
            onPressData={handlePressNext}
            btnTextColor={BLACK}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
          />
        </View>
      </View>
    </View>
  );
}

export default QuestAns;
