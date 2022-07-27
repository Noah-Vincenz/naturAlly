import { StyleSheet, Platform } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_STANDARD_SMALL
} from "resources/styles/typography";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";

export const getStyles = (theme, themeColor) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
    },
    headerContainer: {
      flex: 1,
      alignItems: 'center',
      marginTop: hp('2%')
    },
    headerText: {
      fontSize: FONT_SIZE_STANDARD_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      marginTop: hp('1%'),
    },
    headerText1: {
      color: theme.PRIMARY_TEXT_COLOR,
    },
    headerText2: {
      color: theme.TERTIARY_TEXT_COLOR,
    },
    mainContainer:{
      flex:1,
      marginTop: hp('3%'),
      paddingHorizontal: wp(5),
      backgroundColor: '#272727'

    },
    logoImageContainer: {
      marginTop: hp('2%')
    },
    inputStyle: {
      borderBottomWidth: 0.6,
      borderColor: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      paddingRight: wp("20%"),
      //paddingLeft: Platform.OS === "ios" ? wp("1%") : wp('1%'),
      paddingBottom: Platform.OS === "ios" ? 5 : 3,
      color: themeColor,
    },
    imageLogo: {
      width: wp("25%"),
      height: wp("25%"),
      alignSelf: "center",
      marginTop: hp("5%"),
    },
    formContainer: {
      width: wp("90%"),
      alignSelf: "center",
      marginTop: hp("1%"),
    },
    inputLabelText: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
      color: theme.TERTIARY_TEXT_COLOR,
    },
    inputFieldContainer: {
      marginTop: hp("1%"),
    },
    separator: {
      marginTop: hp("10%"),
    },
    iconBtn: {
      width: wp("20%"),
      height: wp("20%"),
      alignSelf: "center",
      marginTop: hp("5%"),
    },
    bottomLinkContainer: {
      marginTop: hp("1%"),
      alignSelf: "center",
    },
    bottomLinkText: {
      color: theme.TERTIARY_TEXT_COLOR,
      textAlign: "center",
      fontFamily: FONT_FAMILY_NETTO_PRO,
      fontSize: FONT_SIZE_SMALL,
    },
    imageIcon: {
      width: wp("20%"),
      height: wp("20%"),
    },
  });
