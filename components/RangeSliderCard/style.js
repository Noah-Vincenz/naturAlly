import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  FONT_SIZE_EXTRA_SMALL,
  BORDER_RADIUS_1,
  FONT_SIZE_EXTRA_SMALL_2,
} from "../../resources/styles/typography";
import {
  WHITE_DARK,
  GREY_MEDIUM,
  GREY_EXTRA_DARK_1,
  GREY_EXTRA_DARK,
} from "../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../resources/styles/fontFamily";

export const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: GREY_EXTRA_DARK_1,
    borderColor: GREY_EXTRA_DARK,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS_1,
  }
});
