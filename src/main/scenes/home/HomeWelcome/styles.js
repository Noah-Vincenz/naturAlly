import { StyleSheet, Platform } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
  BORDER_RADIUS_1,
  FONT_SIZE_STANDARD_SMALL
} from "resources/styles/typography";
import {
  WHITE_DARK,
  GREY_MEDIUM,
  GREY_DARK,
  BLACK,
  PINK,
} from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { FONT_SIZE_HEADING } from "../../../resources/styles/typography";
import { WHITE } from "../../../resources/styles/colours";

export const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center'
    },
    headerContainer: {
      width: wp('90%'),
      alignItems: 'center'
    },
    cardContainer: {
      backgroundColor: '#272727',
      borderRadius: BORDER_RADIUS_1,
      marginTop: hp('5%')
    },
    initialExplanationGoals: {
      color: 'white',
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    headerTitle: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_HEADING,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    imageContainer: {
      alignItems: 'center'
    },
    allTextContainer: {
      paddingHorizontal: wp('5%')
    },
    pointsContainer: {
      paddingLeft: 10
    },
    pointsText: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      fontSize: FONT_SIZE_EXTRA_SMALL
    },
    headingTextContainer: {
      marginTop: hp("2.5%"),
      width: wp("90%"),
      alignSelf: "center",
    },
    headingText: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    cardHeadingContainer: {
      width: wp("90%"),
      alignSelf: "center",
      marginTop: hp("3%"),
    },
    spinnerCardContainer: {
      width: wp("90%"),
      alignSelf: "center",
      marginTop: hp("1%"),
    },
    infoContainer: {
      position: 'absolute',
      top: hp('1.8%'),
      zIndex: 1,
      left: wp('34%'),
      width: wp('6%'),
      height: wp('6%'),
      borderRadius: wp('3%'),
      borderWidth: 1.2,
      borderColor: PINK
    },
    inputSubButtonContainer: {
      width: wp('90%'),
      alignSelf: 'center',
      flexDirection: 'row',
      backgroundColor: '#141414',
      paddingTop: hp('2%'),
      paddingBottom: hp('2%'),
      borderRadius: BORDER_RADIUS_1,
      marginTop: hp('2%'),
      borderColor: theme.SECONDARY_BACKGROUND_COLOR,
      borderWidth: 0.4,
    },
    text1: {
      color: theme.PRIMARY_TEXT_COLOR,
      marginLeft: wp('3%')
    },
    text2: {
      color: theme.PRIMARY_TEXT_COLOR,
      textAlign: 'right',
      marginRight: wp('3%')
    },
    inputSubContainer1: {
      width: wp('70%')
    },
    inputSubContainer2: {
      width: wp('20%')
    },
    buttonContainer: {
      flexDirection: 'row',
      width: wp('90%'),
      justifyContent: 'center',
      paddingVertical: hp('2%'),
      marginTop: hp('2.5%')
    },
    btnStyle: {
      width: wp('90%'),
      padding: wp('4%'),
      backgroundColor: theme.PRIMARY_BUTTON_COLOR,
      borderRadius: BORDER_RADIUS_1
    },
    btnText: {
      color: WHITE,
      alignSelf: 'center',
      fontSize: FONT_SIZE_STANDARD_SMALL
    },
    bottomImageContainer: {
      width: wp('50%'),
      alignItems: 'center'
    },
    bottomImage:{
      width: wp('12%'), 
      height: wp('12%')
    },
    bottomText:{
      color:GREY_DARK,
      fontFamily:FONT_FAMILY_NETTO_PRO,
      fontSize:FONT_SIZE_SMALL,
      textAlign:'center'
    }
  });
