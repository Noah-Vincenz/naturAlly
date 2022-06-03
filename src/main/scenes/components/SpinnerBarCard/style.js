import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  FONT_SIZE_EXTRA_SMALL,
  BORDER_RADIUS_1,
  FONT_SIZE_EXTRA_SMALL_2,
} from "resources/styles/typography";
import {
  WHITE_DARK,
  GREY_MEDIUM,
  GREY_EXTRA_DARK_1,
  GREY_EXTRA_DARK,
} from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";

export const getStyles = (theme) =>
StyleSheet.create({
  cardContainer: {
    backgroundColor: '#141414',
    borderColor: theme.SECONDARY_BACKGROUND_COLOR,
    borderWidth: 1,
    padding: wp("4%"),
    borderRadius: BORDER_RADIUS_1,
  },
  CircularBarContainer: {
    alignSelf: "center",
  },
  innerContainerOne: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    paddingBottom: hp("2%"),
    marginTop: hp("3%"),
  },
  innerOne: {},
  innerTextOne: {
    color: theme.SECONDARY_TEXT_COLOR,
    opacity: 0.6,
    fontSize:FONT_SIZE_EXTRA_SMALL
  },
  innerTextTwo: {
    color: theme.PRIMARY_TEXT_COLOR,
  },
  innerTwo: {},
  innerContainerTwo: {
    paddingTop: hp("2%"),
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
