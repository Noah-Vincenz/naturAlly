import React, { useState, useCallback } from "react";
import { View, Image, Text } from "react-native";
import {
  PINK,
  WHITE_DARK,
  BLACK,
  GREY_MEDIUM,
  GREY_DARK,
} from "../../resources/styles/colours";
import { styles } from "./style";
import {
  FONT_SIZE_STANDARD_SMALL_1,
  FONT_SIZE_EXTRA_SMALL,
  BORDER_RADIUS_4,
} from "../../resources/styles/typography";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import MultiSlider from "@ptomasroos/react-native-multi-slider";
import { FONT_FAMILY_NETTO_PRO } from "../../resources/styles/fontFamily";

const RangeSliderCard = ({
  from,
  to
}) => {
  const [multiSliderValue, setMultiSliderValue] = useState([0, 100]);

  const [sliderOneValue, setSliderOneValue] = useState([3500]);
  const [sliderOneChanging, setSliderOneChanging] = useState(false);

  const sliderOneValuesChangeStart = () => setSliderOneChanging(true);
  const sliderOneValuesChangeFinish = () => setSliderOneChanging(false);

  return (
    <View style={styles.cardContainer}>
      <MultiSlider
        values={sliderOneValue}
        sliderLength={wp("80%")}
        onValuesChangeStart={sliderOneValuesChangeStart}
        onValuesChange={(values) => {
          setSliderOneValue(values);
        }}
        onValuesChangeFinish={sliderOneValuesChangeFinish}
        markerStyle={{
          backgroundColor: WHITE_DARK,
          backgroundColor: PINK,
          width: wp("5%"),
          height: wp("5%"),
          borderWidth: 2,
          marginTop: hp("0.5%"),
        }}
        min={from}
        max={to}
        selectedStyle={{
          backgroundColor: PINK,
        }}
        trackStyle={{
          height: hp("0.8%"),
          backgroundColor: GREY_DARK,
        }}
        containerStyle={{
          alignSelf:'center'
        }}
      />
      <View
        style={{
          flexDirection: "row",
          alignSelf: "center",
          position:'relative',
          top:-hp('1.2%')
        }}
      >
        <View
          style={{
            width: wp("40%"),
          }}
        >
          <Text
            style={{
              color: WHITE_DARK,
              fontSize: FONT_SIZE_EXTRA_SMALL,
              fontFamily: FONT_FAMILY_NETTO_PRO,
            }}
          >
            3500€
          </Text>
        </View>
        <View
          style={{
            width: wp("40%"),
          }}
        >
          <Text
            style={{
              textAlign: "right",
              color: WHITE_DARK,
              fontSize: FONT_SIZE_EXTRA_SMALL,
              fontFamily: FONT_FAMILY_NETTO_PRO,
            }}
          >
            7000€
          </Text>
        </View>
      </View>
    </View>
  );
}

export default RangeSliderCard;
