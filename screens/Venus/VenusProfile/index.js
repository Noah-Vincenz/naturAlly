import React, { useState } from "react";
import {
  Text,
  View,
  TouchableOpacity,
  SafeAreaView
} from "react-native";
import { styles } from "./style";
import Header from "../../../components/Header";
import SmallCard from "../../../components/SmallCard";
import Button from "../../../components/Button";
import { 
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_EXTRA_SMALL_2 ,
  FONT_WEIGHT_BOLD
} from "../../../resources/styles/typography";
import { 
  WHITE_DARK,
  GREY_MEDIUM ,
  YELLOW,
  GREY_EXTRA_DARK_1
} from "../../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from '../../../resources/styles/fontFamily';

function VenusProfile({ navigation }) {
  return (
    <View style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <Header textData="naturAlly" showLogo={true} />
      </View>
      <View style={styles.smallCardContainer}>
        <SmallCard name="Max Mustermann" designation="Software Engineer" />
      </View>
      <TouchableOpacity
        style={styles.riskProfilecard}
        onPress={() => navigation.navigate("")}
      >
        <View style={styles.riskProfileTextContainer}>
          <Text
            style={{ fontSize: FONT_SIZE_EXTRA_SMALL, color: WHITE_DARK, fontFamily: FONT_FAMILY_NETTO_PRO}}
          >
            Risk Profile
          </Text>
        </View>
        <View style={styles.NumberContainer}>
          <Text
            style={{
              color: YELLOW,
              fontSize: FONT_SIZE_EXTRA_SMALL_2,
              textAlign: "center",
              fontWeight: FONT_WEIGHT_BOLD,
            }}
          >
            5
          </Text>
        </View>
      </TouchableOpacity>
      <View style={styles.paragraphTextContainer}>
        <Text
          style={{ color: GREY_MEDIUM, fontFamily: FONT_FAMILY_NETTO_PRO, opacity: 0.6 }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec porta
          tincidunt mi, ut bibendum orci. Aliquam porttitor, ex ut mattis
          dictum, libero turpis accumsan orci, nec elementum ipsum tortor at
          arcu Lorem ipsum dolor sit amet, consectetur adipiscing elit.{" "}
        </Text>
      </View>
      <View style={styles.AccessbuttonContainer}>
        <Button
          backgroundColor={YELLOW}
          btnTitle="ASSESS"
          navigation={navigation}
          btnTextColor={GREY_EXTRA_DARK_1}
          fontSize={FONT_SIZE_SMALL}
          fontFamily={FONT_FAMILY_NETTO_PRO}
          onPressData={() => navigation.navigate("RiskSRRI")}
        />
      </View>
      <View style={styles.completeRiskBtnContainer}>
        <Button
          backgroundColor={GREY_EXTRA_DARK_1}
          btnTitle="Complete Risk Profile"
          navigation={navigation}
          btnTextColor={WHITE_DARK}
          fontSize={FONT_SIZE_SMALL}
          fontFamily={FONT_FAMILY_NETTO_PRO}
          onPressData={()=>navigation.navigate('CompleteRiskProfile')}
        />
      </View>
    </View>
  );
}

export default VenusProfile;
