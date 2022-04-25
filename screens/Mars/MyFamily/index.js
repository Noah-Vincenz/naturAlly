import React, { useState } from "react";
import { Text, View } from "react-native";
import { styles } from "./style";
import Header from "../../../components/Header";
import Button from "../../../components/Button";
import InputField from "../../../components/InputField";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  WHITE_DARK,
  PINK,
  GREY_DARK,
  GREY_MEDIUM_2,
} from "../../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../../resources/styles/fontFamily";
import { FONT_SIZE_SMALL } from "../../../resources/styles/typography";

function MyFamily({ navigation }) {
  const [partnerName, setPartnerName] = useState("");
  const [parterDateofBirth, setParterDateofBirth] = useState("");
  const [childenNames, setChildrenNames] = useState([
    {
      name: "",
    },
  ]);
  const [childrenDateofbirth, setChildrenDateofbirth] = useState([
    {
      dob: "",
    },
  ]);

  const addInput = () => {
    setChildrenNames((prevState) => [
      ...prevState,
      {
        name: "",
      },
    ]);
    setChildrenDateofbirth((prevState) => [
      ...prevState,
      {
        dob: "",
      },
    ]);
  };

  const handleChangeText1 = (val, index) => {
    setChildrenNames((prevState) => {
      const newArr = prevState.slice();
      newArr[index].name = val;
      return newArr;
    });
  };

  const handleChangeText2 = (val, index) => {
    setChildrenDateofbirth((prevState) => {
      const newArr = prevState.slice();
      newArr[index].dob = val;
      return newArr;
    });
  };

  return (
    <View style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <Header textData="Goals" showLogo={true} />
      </View>
      <View style={styles.headingTextContainer}>
        <Text style={styles.headingText}>My family</Text>
      </View>
      <View style={styles.rowContainerOne}>
        <View style={styles.inputOneContainer}>
          <Text style={styles.inputHeadingText}>Partner</Text>
          <InputField
            style={styles.inputStyle}
            placeholderTextColor={GREY_DARK}
            placeholder="Partner name"
            borderColorProp={GREY_MEDIUM_2}
            value={partnerName}
            onChangeText={(val) => setPartnerName(val)}
          />
        </View>
        <View style={styles.inputOneContainer}>
          <Text style={styles.inputHeadingText}>Date of birth</Text>
          <InputField
            style={styles.inputStyle}
            placeholderTextColor={GREY_DARK}
            placeholder="Date of birth"
            borderColorProp={GREY_MEDIUM_2}
            value={parterDateofBirth}
            onChangeText={(val) => setParterDateofBirth(val)}
          />
        </View>
      </View>
      <View style={styles.inputTextContainer}>
        <View style={{ width: wp("40%") }}>
          <Text style={styles.inputHeadingTextOne}>Children</Text>
        </View>
        <View style={{ width: wp("40%") }}>
          <Text style={styles.inputHeadingTextOne}>Date of birth</Text>
        </View>
      </View>
      <View style={[styles.rowContainerOne]}>
        <View style={styles.inputOneContainer}>
          {childenNames.map((item, index) => (
            <InputField
              style={styles.inputStyle}
              placeholderTextColor={GREY_DARK}
              placeholder="Child name"
              borderColorProp={GREY_MEDIUM_2}
              onChangeText={(val) => handleChangeText1(val, index)}
              value={item.name}
            />
          ))}
        </View>
        <View style={styles.inputOneContainer}>
          {childrenDateofbirth.map((item, index) => (
            <InputField
              style={styles.inputStyle}
              placeholderTextColor={GREY_DARK}
              placeholder="Date of birth"
              borderColorProp={GREY_MEDIUM_2}
              onChangeText={(val) => handleChangeText2(val, index)}
              value={item.dob}
            />
          ))}
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <Button
          backgroundColor={PINK}
          btnTitle="ADD MORE"
          navigation={navigation}
          onPressData={addInput}
          btnTextColor={WHITE_DARK}
          fontSize={FONT_SIZE_SMALL}
          fontFamily={FONT_FAMILY_NETTO_PRO}
          showIcon={true}
        />
      </View>
      <View style={[styles.buttonContainer, { marginTop: hp("3%") }]}>
        <Button
          backgroundColor={GREY_DARK}
          btnTitle="SAVE"
          navigation={navigation}
          onPressData={addInput}
          btnTextColor={WHITE_DARK}
          fontSize={FONT_SIZE_SMALL}
          fontFamily={FONT_FAMILY_NETTO_PRO}
        />
      </View>
    </View>
  );
}

export default MyFamily;
