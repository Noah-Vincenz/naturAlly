import { StyleSheet, Platform } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
} from "resources/styles/typography";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";

export const getStyles = (theme, themeColor) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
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
    noTextContainerStyle: {
      backgroundColor: 'black',
      borderBottomColor: theme.SECONDARY_BACKGROUND_COLOR,
      borderBottomWidth: 1
    },
    textContainerStyle: {
      backgroundColor: 'black',
      borderColor: themeColor,
      borderBottomWidth: 1
    },
    codeTextStyle: {
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_BORDER_COLOR
    },
    containerStyle: {
      width: wp('90%')
    },
    textInputProps: {
      placeholderTextColor: theme.PRIMARY_BORDER_COLOR
    },
    textInputStyle: {
      color: themeColor,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    countryPickerButtonStyle: {
      top: wp('5%'),
      width: wp('12%'),
      paddingBottom: wp('1.2%'),
      // backgroundColor: 'red'
    },
    countrySelected: {
      borderBottomColor: theme.ORANGE,
      borderBottomWidth: 0.5
    },
    countryNotSelected: {
      borderBottomColor: theme.PRIMARY_BORDER_COLOR,
      borderBottomWidth: 0.5
    },
    secondContainer: {
      flexDirection: 'row',
    },
    phoneInput: {
      width: wp('78%'),
      paddingLeft: wp('3%')
    },
    imageStyle: {
      left: wp('71%')
    }
  });
