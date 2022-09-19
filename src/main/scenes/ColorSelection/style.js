import {Platform, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
} from 'resources/styles/typography';

import {FONT_FAMILY_NETTO_PRO} from 'resources/styles/fontfamily';
import {GREY_EXTRA_DARK_1} from 'resources/styles/colours';

export const getStyles = (theme, themeColor) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
    },
    headerContainer: {
      marginTop: hp('3%'),
      width: wp('90%'),
      alignSelf: 'center',
    },
    logoImageContainer: {
      marginTop: hp('5%'),
      alignSelf: 'center',
    },
    imageLogo: {
      width: wp('50%'),
      height: wp('50%'),
    },
    calenderInputContainer: {
      width: wp('90%'),
      alignSelf: 'center',
      marginTop: hp('4%'),
    },
    inputStyle: {
      borderBottomWidth: 0.6,
      borderColor: theme.themeColor,
      color: themeColor,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      paddingRight: wp('20%'),
      // paddingLeft:Platform.OS === 'ios' ? wp('1%'): 0,
      paddingBottom: Platform.OS === 'ios' ? 5 : 3,
    },
    inputParagraphContainer: {
      width: wp('90%'),
      alignSelf: 'center',
      marginTop: hp('1%'),
    },
    inputParagraphText: {
      color: theme.SECONDARY_TEXT_COLOR,
      opacity: 0.6,
      fontSize: FONT_SIZE_EXTRA_SMALL,
    },
    colorSelectionContainer: {
      width: wp('90%'),
      alignSelf: 'center',
      marginTop: hp('3%'),
    },
    colorSelectionText: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    colorSelectionParagraphContainer: {
      width: wp('90%'),
      alignSelf: 'center',
      marginTop: hp('1%'),
    },
    colorSelectionParagraphText: {
      color: theme.SECONDARY_TEXT_COLOR,
      opacity: 0.6,
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    colorContainer: {
      width: wp('90%'),
      alignSelf: 'center',
      flexDirection: 'row',
      marginTop: hp('2%'),
    },
    colorImage: {
      width: wp('8%'),
      height: wp('8%'),
    },
    colorImageContainer: {
      paddingRight: wp('3%'),
    },
    buttonContainer: {
      width: wp('90%'),
      alignSelf: 'center',
      marginTop: hp('3%'),
    },
    postcodeInputContainer: {
      marginTop: hp('2%'),
      width: wp('90%'),
      alignSelf: 'center',
    },
    calenderContainer: {
      width: wp('92%'),
      paddingBottom: 10,
      paddingTop: 10,
      alignSelf: 'center',
      backgroundColor: GREY_EXTRA_DARK_1,
      borderWidth: 2,
      //borderColor:theme.PRIMARY_BORDER_COLOR
    },
    calenderInputContainer1: {
      borderBottomWidth: 0.6,
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingRight: wp('2%'),
      height: Platform.OS === 'ios' ? hp('3%') : hp('5%'),
    },
  });
