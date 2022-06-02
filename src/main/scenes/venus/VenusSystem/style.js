import { StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  FONT_SIZE_STANDARD_SMALL,
  FONT_SIZE_EXTRA_SMALL, 
  FONT_SIZE_STANDARD,
  FONT_SIZE_STANDARD_SMALL
} from "resources/styles/typography";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { 
    WHITE_DARK,
    GREY_MEDIUM,
    GREY_DARK,
    BLACK
} from "resources/styles/colours";


export const getStyles = (theme) =>
 StyleSheet.create({
  Container: {
    backgroundColor: BLACK,
    flex: 1,
  },
  headerContainer: {
    marginTop: hp('3%'),
  },
  logoImage: {
    width: wp('28%'),
    height: wp('28%'),
    alignSelf: "center",
    position: "relative",
    top: hp('4%'),
  },
  
  headingTextContainer: {
    marginTop: hp('6%'),
  },
  innerContainer: {
    width: wp('90%'),
    height: hp('50%'),
    alignSelf: "center",
    zIndex: -1,
    marginTop: -hp('3%'),
  },
  headingText: {
    paddingLeft: wp('10%'),
    fontSize: FONT_SIZE_STANDARD,
    color: WHITE_DARK,
    fontFamily: FONT_FAMILY_NETTO_PRO,
    marginTop: hp('1%'),
  },
  paragraphContainer: {
    paddingLeft: wp('10%'),
    paddingRight: wp('10%'),
    marginTop: hp('1%'),
  },
  paragraphText: {
    fontSize: FONT_SIZE_EXTRA_SMALL,
    color: WHITE_DARK,
    fontFamily: FONT_FAMILY_NETTO_PRO,
    color: GREY_MEDIUM,
    opacity: 0.6,
  },
  BottomContainer: {
    alignSelf: "center",
    marginTop: hp('9%'),
  },
  bottomImageLogo: {
    width: wp('16%'),
    height: wp('16%'),
    alignSelf:'center'
  },
  loadingText: {
    textAlign: "center",
    fontSize: FONT_SIZE_STANDARD_SMALL,
    fontFamily: FONT_FAMILY_NETTO_PRO,
    color: GREY_DARK,
    marginTop: hp('1%'),
  },
});
