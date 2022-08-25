import React, { useState, useCallback } from "react";
import { View, Image, Text } from "react-native";
import {
  RED_GOALS_DARK,
  WHITE_DARK,
  BLACK,
  GREY_MEDIUM,
  GREY_DARK,
} from "resources/styles/colours";
import { styles } from "./style";
import {
  FONT_SIZE_STANDARD_SMALL_1,
  FONT_SIZE_EXTRA_SMALL,
  BORDER_RADIUS_4,
  FONT_SIZE_SMALL,
} from "resources/styles/typography";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import MultiSlider from "@ptomasroos/react-native-multi-slider";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";

import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./style";

const RangeSliderCard = ({ from, to, rangeTextKey, rangeTextValue }) => {
  const [multiSliderValue, setMultiSliderValue] = useState([0, 100]);

  const [sliderOneValue, setSliderOneValue] = useState([3500]);
  const [sliderOneChanging, setSliderOneChanging] = useState(false);

  const sliderOneValuesChangeStart = () => setSliderOneChanging(true);
  const sliderOneValuesChangeFinish = () => setSliderOneChanging(false);

  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);

  return (
    <View
      style={[
        styles.cardContainer,
        rangeTextKey && rangeTextValue
          ? { backgroundColor: theme.PRIMARY_BACKGROUND_COLOR, borderWidth: 0 }
          : null,
      ]}
    >
      {rangeTextKey && rangeTextValue ? (
        <View
          style={{
            flexDirection: "row",
            alignSelf: "center",
            //backgroundColor:'red'
          }}
        >
          <View
            style={{
              width: wp("60%"),
            }}
          >
            <Text
              style={{
                color: theme.SECONDARY_TEXT_COLOR,
                fontSize: FONT_SIZE_SMALL,
                fontFamily: FONT_FAMILY_NETTO_PRO,
              }}
            >
              {rangeTextKey}
            </Text>
          </View>
          <View
            style={{
              width: wp("30%"),
            }}
          >
            <Text
              style={{
                textAlign: "right",
                color: theme.PRIMARY_TEXT_COLOR,
                fontSize: FONT_SIZE_SMALL,
                fontFamily: FONT_FAMILY_NETTO_PRO,
              }}
            >
              {rangeTextValue}
            </Text>
          </View>
        </View>
      ) : null}

      <MultiSlider
        values={sliderOneValue}
        sliderLength={rangeTextKey && rangeTextValue ? wp("90%") : wp("80%")}
        onValuesChangeStart={sliderOneValuesChangeStart}
        onValuesChange={(values) => {
          setSliderOneValue(values);
        }}
        onValuesChangeFinish={sliderOneValuesChangeFinish}
        markerStyle={{
          backgroundColor: RED_GOALS_DARK,
          width: wp("5%"),
          height: wp("5%"),
          borderWidth: 2,
          marginTop: hp("0.5%"),
        }}
        min={from}
        max={to}
        selectedStyle={{
          backgroundColor: RED_GOALS_DARK,
        }}
        trackStyle={{
          height: hp("0.8%"),
          backgroundColor: theme.TERTIARY_TEXT_COLOR,
        }}
        containerStyle={{
          alignSelf: "center",
        }}
      />
      {to && from ? (
        <View
          style={{
            flexDirection: "row",
            alignSelf: "center",
            position: "relative",
            top: -hp("1.2%"),
          }}
        >
          <View
            style={{
              width: wp("40%"),
            }}
          >
            <Text
              style={{
                color: theme.PRIMARY_TEXT_COLOR,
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
                color: theme.PRIMARY_TEXT_COLOR,
                fontSize: FONT_SIZE_EXTRA_SMALL,
                fontFamily: FONT_FAMILY_NETTO_PRO,
              }}
            >
              7000€
            </Text>
          </View>
        </View>
      ) : null}
    </View>
  );
};

export default RangeSliderCard;
