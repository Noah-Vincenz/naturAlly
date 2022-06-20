import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./style";
import { WHITE_DARK } from "resources/styles/colours";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";

const CheckboxSmallCard = ({ radioProps, onSelect, cardContent }) => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);
  const [userOption, setUserOption] = useState(null);
  const [select, setSelect] = useState(null);

  const selectHandler = (value, index) => {
    const active = select === index ? -1 : index;
    setSelect(active);
    onSelect(value);
    setUserOption(value);
  };
  return (
    <View style={styles.Container}>
      <View>
        <Text
          style={[styles.questionText, { color: theme.PRIMARY_TEXT_COLOR }]}
        >
          {cardContent}
        </Text>
      </View>
      <View style={styles.checkboxMainContainer}>
        {radioProps.map((item, index) => (
          <View
            style={{
              paddingRight: wp("3%"),
              flexDirection: "row",
              marginTop: hp("1%"),
            }}
          >
            <TouchableOpacity
              onPress={() => selectHandler(item.value, index)}
              style={{
                width: wp("5%"),
                height: wp("5%"),
                borderColor: theme.PRIMARY_TEXT_COLOR,
                borderWidth: 2,
                borderRadius: wp("2.5%"),
                justifyContent: "center",
              }}
            >
              <View
                style={[select === index ? styles.innerCircleContainer : null]}
              >
                <Text>.</Text>
              </View>
            </TouchableOpacity>
            <View style={{ justifyContent: "center", marginLeft: wp("2%") }}>
              <Text
                style={{
                  color: theme.PRIMARY_TEXT_COLOR,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                }}
              >
                {item.value}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

export default CheckboxSmallCard;
