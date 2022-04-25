import { StyleSheet, Platform } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
  BORDER_RADIUS_1,
} from "../../../resources/styles/typography";
import {
  WHITE_DARK,
  GREY_MEDIUM,
  GREY_DARK,
  BLACK,
  GREY_EXTRA_DARK_1,
  GREY_EXTRA_DARK,
  PINK,
  PRIMARY_ORANGE_DARK,
  BLACK_SHADE_1,
} from "../../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../../resources/styles/fontFamily";

export const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: BLACK,
    flex: 1,
  },
  headerContainer: {
    marginTop: Platform.OS === "ios" ? hp("8%") : hp("3%"),
    width: wp("96%"),
  },
  headingTextContainer: {
    marginTop: hp("3.5%"),
    width: wp("90%"),
    alignSelf: "center",
  },
  headingText: {
    color: WHITE_DARK,
    fontSize: FONT_SIZE_SMALL,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  },
  ProgressiveBarContainer: {
    width: wp("90%"),
    alignSelf: "center",
    marginTop: hp("2%"),
  },
  dropDownBtnContainer: {
    backgroundColor: GREY_EXTRA_DARK_1,
    borderColor: GREY_EXTRA_DARK,
    borderWidth: 1,
    marginTop: hp("1.8%"),
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: wp("3%"),
    paddingBottom: wp("3%"),
    paddingLeft: wp("6%"),
    paddingRight: wp("6%"),
  },
  downArrowIcon: {
    width: wp("8%"),
    height: wp("8%"),
  },
  Text1: {
    fontSize: FONT_SIZE_EXTRA_SMALL,
    fontFamily: FONT_FAMILY_NETTO_PRO,
    color: WHITE_DARK,
  },
  Text2: {
    fontFamily: FONT_FAMILY_NETTO_PRO,
    fontSize: FONT_SIZE_EXTRA_SMALL,
    color: PINK,
  },
  dropDownContentContainer: {
    backgroundColor: BLACK_SHADE_1,
    paddingBottom: hp("2%"),
  },
  ParagraphContainer: {
    width: wp("90%"),
    alignSelf: "center",
    marginTop: hp("1.8%"),
  },
  innerDropdownContainer: {
    flexDirection: "row",
    width: wp("90%"),
    alignSelf: "center",
    backgroundColor: GREY_EXTRA_DARK_1,
    borderColor: GREY_EXTRA_DARK,
    borderWidth: 1,
    marginTop: hp("2%"),
    justifyContent: "space-between",
    paddingTop: wp("1%"),
    paddingBottom: wp("1%"),
    paddingLeft: wp("4%"),
    paddingRight: wp("4%"),
    borderTopLeftRadius: BORDER_RADIUS_1,
    borderTopRightRadius: BORDER_RADIUS_1,
    borderTopWidth: 1,
    borderTopColor: GREY_DARK,
    borderBottomWidth: 0,
  },
  rightArrowIcon: {
    width: wp("8%"),
    height: wp("8%"),
  },
  cashText: {
    justifyContent: "center",
  },
  paragraphText: {
    color: GREY_MEDIUM,
    opacity: 0.6,
  },
  innerDropDownContentContainer: {
    backgroundColor: BLACK,
    width: wp("90%"),
    alignSelf: "center",
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomColor: GREY_EXTRA_DARK_1,
    borderLeftColor: GREY_EXTRA_DARK_1,
    borderRightColor: GREY_EXTRA_DARK_1,
    borderBottomLeftRadius: BORDER_RADIUS_1,
    borderBottomRightRadius: BORDER_RADIUS_1,
  },
  innerDropDownView1: {
    flexDirection: "row",
    paddingTop: wp("1%"),
    paddingBottom: wp("1%"),
    marginTop: hp("2%"),
    alignSelf: "center",
  },
  innerDropDownView2: {
    backgroundColor: GREY_DARK,
    borderBottomLeftRadius: BORDER_RADIUS_1,
    borderBottomRightRadius: BORDER_RADIUS_1,
    marginTop: hp("2%"),
    paddingTop: hp("1.2%"),
    paddingBottom: hp("1.2%"),
  },
  descriptionContainer: {
    width: wp("55%"),
  },
  priceContainer: {
    borderBottomWidth: 1,
    width: wp("25%"),
    paddingBottom: hp("0.4%"),
    borderColor: GREY_DARK,
  },
  cashContainer: {
    flexDirection: "row",
    paddingTop: wp("1%"),
    paddingBottom: wp("1%"),
    marginTop: hp("2%"),
    width: wp("90%"),
    alignSelf: "center",
    justifyContent: "space-between",
    paddingLeft: wp("4%"),
    paddingRight: wp("4%"),
    borderRadius: BORDER_RADIUS_1,
    borderWidth: 1,
    borderColor: GREY_EXTRA_DARK_1,
  },
  buttonContainer:{
    width: wp("90%"),
    alignSelf: "center",
    marginTop: hp("2%")
  }
});
