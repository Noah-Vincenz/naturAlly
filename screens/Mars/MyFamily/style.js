import { StyleSheet, Platform } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  FONT_SIZE_SMALL
} from "../../../resources/styles/typography";
import {
  WHITE_DARK,
  GREY_MEDIUM,
  GREY_DARK,
  BLACK
} from "../../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../../resources/styles/fontFamily";

export const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: BLACK,
    flex: 1,
  },
  headerContainer: {
    marginTop: Platform.OS === "ios" ? hp("8%") : hp("3%"),
    width: wp("90%"),
    alignSelf: "center",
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
  rowContainerOne: {
    width: wp("90%"),
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: hp("2%"),
  },
  inputOneContainer: {
    width: wp("40%"),
  },
  inputStyle: {
    borderBottomWidth: 0.6,
    borderColor: GREY_DARK,
    color: WHITE_DARK,
    fontFamily: FONT_FAMILY_NETTO_PRO,
    paddingLeft: Platform.OS === "ios" ? wp("1%") : 0,
    paddingBottom: Platform.OS === "ios" ? 5 : 3,
  },
  inputHeadingText: {
    color: GREY_MEDIUM,
    position: "relative",
    top: hp("1%"),
    opacity: 0.6,
  },
  inputHeadingTextOne:{
    color: GREY_MEDIUM,
    position: "relative",
    top: hp("2.5%"),
    opacity: 0.6,
  },
  buttonContainer: {
    width: wp("90%"),
    alignSelf: "center",
    marginTop: hp("6%"),
  },
  inputTextContainer:{
    flexDirection:'row',
    width:wp('90%'),
    alignSelf:'center',
    justifyContent: "space-between",
    marginTop:hp('4%')
  }
});
