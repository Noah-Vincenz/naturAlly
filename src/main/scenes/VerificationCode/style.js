import { StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  FONT_SIZE_SMALL,
  FONT_SIZE_STANDARD_SMALL
} from "resources/styles/typography";

import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";

export const getStyles = (theme) =>
 StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  LogoImageContainer: {
    marginTop:hp('3%')
  },
  imageLogo: {
    width: wp('25%'),
    height: wp('25%'),
    alignSelf: "center",
    marginTop: hp('10%'),
  },
  HeadingText: {
    fontSize: FONT_SIZE_STANDARD_SMALL,
    fontFamily: FONT_FAMILY_NETTO_PRO,
    marginTop: hp('8%'),
    textAlign: "center",
    color: theme.PRIMARY_TEXT_COLOR,
  },
  paragraphContainer: {
    width: wp('70%'),
    alignSelf: "center",
    marginTop: hp('4%'),
  },
  paragraphText: {
    fontSize: FONT_SIZE_SMALL,
    fontFamily: FONT_FAMILY_NETTO_PRO,
    opacity: 0.6,
    textAlign: "center",
    color: theme.SECONDARY_TEXT_COLOR,
  },
  otpinputcontainer: {
    marginTop: hp('3%'),
    alignSelf: "center",
  },
  bottomLinkContainer: {
    marginTop: hp('4%'),
    width: wp('50%'),
    alignSelf: "center",
  },
  bottomLinkText: {
    textAlign: "center",
    fontFamily: FONT_FAMILY_NETTO_PRO,
    color: theme.TERTIARY_TEXT_COLOR
  },
  iconBtn:{
    width:wp('20%'),
    height:wp('20%'),
    alignSelf:'center',
    marginTop:hp('5%'),
  },
  imageIcon: {
    width: wp("20%"),
    height: wp("20%"),
  },
});
