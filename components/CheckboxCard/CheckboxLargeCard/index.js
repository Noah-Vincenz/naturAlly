import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "./style";
import {
  WHITE_DARK,
  DARK_1,
  DARK_2,
  DARK_3,
} from "../../../resources/styles/colours";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { FONT_FAMILY_NETTO_PRO } from "../../../resources/styles/fontFamily";
import LinearGradient from "react-native-linear-gradient";
import {
  BORDER_RADIUS_1,
} from "../../../resources/styles/typography";

const CheckboxLargeCard = ({ radioProps, onSelect }) => {
  const [userOption, setUserOption] = useState(null);
  const [select, setSelect] = useState(null);

  const selectHandler = (value, index) => {
    const active = select === index ? -1 : index;
    setSelect(active);
    onSelect(value);
    setUserOption(value);
  };
  return (
    <LinearGradient
      colors={[DARK_1, DARK_2, DARK_3]}
      style={{
        width: wp("90%"),
        alignSelf: "center",
        marginTop: hp("2%"),
        padding: wp("5%"),
        borderRadius: BORDER_RADIUS_1,
      }}
    >
      <View>
        <Text style={[styles.questionText, { color: WHITE_DARK }]}>
          {radioProps.quest}
        </Text>
      </View>
      <View style={styles.checkboxMainContainer}>
        {radioProps.answers.map((item, index) => (
          <View
            style={{
              flexDirection: "row",
              marginTop: hp("2%"),
            }}
          >
            <TouchableOpacity
              onPress={() => selectHandler(item.value, index)}
              style={{
                width: wp("4%"),
                height: wp("4%"),
                borderColor: WHITE_DARK,
                borderWidth: 2,
                borderRadius: wp("2%"),
                justifyContent: "center",
                alignSelf:'center',
              }}
            >
              <View
                style={[select === index ? styles.innerCircleContainer : null]}
              >
                <Text>.</Text>
              </View>
            </TouchableOpacity>
            <View style={{ marginLeft: wp("4%")}}>
              <Text
                style={{ color: WHITE_DARK, fontFamily: FONT_FAMILY_NETTO_PRO, opacity:0.5,  }}
              >
                {item.value}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </LinearGradient>
  );
};

export default CheckboxLargeCard;
