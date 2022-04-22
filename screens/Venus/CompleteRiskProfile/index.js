import React, { useState } from "react";
import { Text, View } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { styles } from "./style";
import Header from "../../../components/Header";
import CheckedTask from "../../../components/CheckedTask";
import Button from "../../../components/Button";
import { RadioButton } from "react-native-paper";

const iconYellowChecked = require("../../../assets/images/checked_yellow.png");
const blackIconUnchecked = require("../../../assets/images/black_unchecked.png");
const blackIconChecked = require("../../../assets/images/black_checked.png");
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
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
  GREY_DARK,
} from "../../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../../resources/styles/fontFamily";
import { NavigationContainer } from "@react-navigation/native";

function CompleteRiskProfile({ navigation }) {
  return (
    <View style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <Header 
          textData="Risk" 
          showBackIcon={true} 
          backPress={()=>navigation.goBack()}
        />
      </View>
      <View style={styles.headingTextContainer}>
        <Text style={styles.textOne}>
          Complete your <Text style={{ color: YELLOW }}>VENUS</Text> profile and
          participate in{"\n"}the
        </Text>
        <Text style={styles.textTwo}>Your Extended Risk Profile</Text>
      </View>
      <View style={styles.buttonContainer}>
        <View style={styles.buttonInnerContainer}>
          <Button
            borderWidth={1}
            borderColor={YELLOW}
            btnTitle="Risk-bearing capacity Income"
            navigation={navigation}
            btnTextColor={WHITE_DARK}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
            onPressData={()=>navigation.navigate("QuestAns",{questData:1})}
          />
        </View>
        <View style={{ marginTop: hp("2%") }}></View>
        <View style={styles.buttonInnerContainer}>
          <Button
            borderWidth={1}
            borderColor={YELLOW}
            btnTitle="Risk-bearing capacity Assets"
            navigation={navigation}
            btnTextColor={WHITE_DARK}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
            onPressData={()=>navigation.navigate("QuestAns",{questData:2})}
          />
        </View>
        <View style={{ marginTop: hp("2%") }}></View>
        <View style={styles.buttonInnerContainer}>
          <Button
            borderWidth={1}
            borderColor={YELLOW}
            btnTitle="Risk appetite"
            navigation={navigation}
            btnTextColor={WHITE_DARK}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
            onPressData={()=>navigation.navigate("QuestAns",{questData:3})}
          />
        </View>
      </View>
      <View
        style={{ width: wp("90%"), alignSelf: "center", marginTop: hp("20%") }}
      >
        <Button
          backgroundColor={YELLOW}
          btnTitle="FURTHER"
          navigation={navigation}
          btnTextColor={BLACK}
          fontSize={FONT_SIZE_SMALL}
          fontFamily={FONT_FAMILY_NETTO_PRO}
        />
      </View>
    </View>
  );
}

export default CompleteRiskProfile;
