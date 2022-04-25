import React, { useState } from "react";
import { Text, View, ScrollView } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { styles } from "./style";
import Header from "../../../components/Header";
import CheckboxSmallCard from "../../../components/CheckboxCard/CheckboxSmallCard";
import Button from '../../../components/Button';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  WHITE_DARK,
  PINK,
} from "../../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from '../../../resources/styles/fontFamily';
import { FONT_SIZE_SMALL } from '../../../resources/styles/typography';

function Goals({ navigation }) {
  const [checked, setChecked] = useState("");
  const [checked1, setChecked1] = useState("");

  const options1 = [
    { label: "val1", value: "Yes" },
    { label: "val2", value: "No" },
  ];

  const options2 = [
    { label: "val1", value: "Yes" },
    { label: "val2", value: "No" },
  ];

  return (
    <View style={styles.safeArea}>
      <ScrollView>
      <View style={styles.headerContainer}>
        <Header textData="Goals" showLogo={true} />
      </View>
      <View style={styles.headingTextContainer}>
        <Text style={styles.headingText}>My active goals</Text>
      </View>
      <View style={styles.paragraphTextContainer}>
        <Text style={styles.paragraphText}>
          Ally, based on your information, your current goals and plans are
          defined. Before you edit or confirm them, take your time to look at
          them.
        </Text>
      </View>
      <View style={{ marginTop: hp("1%") }}></View>
      <View style={styles.paragraphTextContainer}>
        <Text style={[styles.paragraphText, { color: PINK, opacity: 1 }]}>
          Click on the respective target to have your recommendations explained
          to you.
        </Text>
      </View>
      <View style={{ marginTop: hp("1%") }}></View>
      <View style={styles.paragraphTextContainer}>
        <Text style={[styles.paragraphText]}>
          To invest your money in a sustainable and future-proof way, you take 3
          paths:
        </Text>
        <View style={{ marginTop: hp("2%") }}></View>
        <View style={styles.innerTextContainer}>
          <View style={styles.pointContainer}>
            <Text style={{ color: WHITE_DARK }}>1.</Text>
          </View>
          <View style={styles.pointTextContainer}>
            <Text style={[styles.paragraphText, { marginLeft: wp("4%") }]}>
              The safe, monetary value for more liquidity.
            </Text>
          </View>
        </View>
        <View style={{ marginTop: hp("1%") }}></View>
        <View style={styles.innerTextContainer}>
          <View style={styles.pointContainer}>
            <Text style={{ color: WHITE_DARK }}>2.</Text>
          </View>
          <View style={styles.pointTextContainer}>
            <Text style={[styles.paragraphText, { marginLeft: wp("4%") }]}>
              The property, tangible asset for your standard of living.
            </Text>
          </View>
        </View>
        <View style={{ marginTop: hp("1%") }}></View>
        <View style={styles.innerTextContainer}>
          <View style={styles.pointContainer}>
            <Text style={{ color: WHITE_DARK }}>3.</Text>
          </View>
          <View style={styles.pointTextContainer}>
            <Text style={[styles.paragraphText, { marginLeft: wp("4%") }]}>
              The pension, productive value for your future provisions.
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.paragraphTextContainer}>
        <Text style={styles.paragraphText}>
          Then set your personal goals, increase your impact and ensure the
          financial security of your future.
        </Text>
      </View>

      <View style={styles.myFamilyContainer}>
        <Text style={styles.myFamilyText}>My family</Text>
      </View>
      <View style={styles.cardCheboxContainer}>
        <View style={{width:wp('42%')}}>
          <CheckboxSmallCard
            radioProps={options1}
            onSelect={(val) => setChecked(val)}
            cardContent="Do you have a partner?"
          />
        </View>
        <View style={{width:wp('42%')}}>
          <CheckboxSmallCard
            radioProps={options1}
            onSelect={(val) => setChecked1(val)}
            cardContent="Do you have a children?"
          />
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <Button 
           backgroundColor={PINK}
           btnTitle="CONTINUE"
           navigation={navigation}
           btnTextColor={WHITE_DARK}
           fontSize={FONT_SIZE_SMALL}
           fontFamily={FONT_FAMILY_NETTO_PRO}
           onPressData={()=>navigation.navigate('SummaryGoals')}
        />
      </View>
      </ScrollView>
    </View>
  );
}

export default Goals;
