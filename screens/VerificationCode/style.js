import { StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  FONT_SIZE_SMALL,
  FONT_SIZE_STANDARD_SMALL
} from "../../resources/styles/typography";
import { 
  GREY_DARK
} from "../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../resources/styles/fontFamily";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  LogoImageContainer: {},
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
  },
  otpinputcontainer: {
    marginTop: hp('3%'),
    alignSelf: "center",
  },
  BottomLinkContainer: {
    marginTop: hp('4%'),
    width: wp('50%'),
    alignSelf: "center",
  },
  bottomLinkText: {
    textAlign: "center",
    fontFamily: FONT_FAMILY_NETTO_PRO,
    opacity: 0.9,
  },
  IconBtn:{
    width:wp('20%'),
    height:wp('20%'),
    alignSelf:'center',
    marginTop:hp('5%'),
  },
});
