import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily.js";
import {
  FONT_SIZE_LARGE,
  FONT_SIZE_SMALL,
} from "resources/styles/typography.js";

export const getStyles = (theme) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
    },
    image: {
      width: wp("50%"),
      height: wp("50%"),
      alignSelf: "center",
      position: "relative",
    },
    imageContainer: {
      marginTop: hp("20%"),
    },
    textContainer: {
      position: "relative",
    },
    textnaturally: {
      fontSize: FONT_SIZE_LARGE,
      textAlign: "center",
      fontFamily: FONT_FAMILY_NETTO_PRO,
      marginTop: wp("5%"),
      color: theme.PRIMARY_TEXT_COLOR,
    },
    textnaturallysecond: {
      fontSize: FONT_SIZE_SMALL,
      textAlign: "center",
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
      opacity: 0.7,
    },
  });
