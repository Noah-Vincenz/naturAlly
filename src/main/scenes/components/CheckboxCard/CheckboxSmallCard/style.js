import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  FONT_SIZE_EXTRA_SMALL,
  BORDER_RADIUS_1,
} from "resources/styles/typography";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";

export const getStyles = (theme) =>
  StyleSheet.create({
    Container: {
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
      padding: wp("3%"),
      borderRadius: BORDER_RADIUS_1,
    },
    questionText: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    checkboxMainContainer: {
      flexDirection: "row",
    },
    innerCircleContainer: {
      backgroundColor: theme.PRIMARY_TEXT_COLOR,
      width: wp("3%"),
      height: wp("3%"),
      borderRadius: wp("1.5%"),
      alignSelf: "center",
    },
  });
