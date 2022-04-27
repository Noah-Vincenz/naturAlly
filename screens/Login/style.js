import { Platform, StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  FONT_SIZE_SMALL,
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_EXTRA_SMALL 
} from "../../resources/styles/typography";
import { 
  WHITE_DARK,
  GREY_MEDIUM,
  GREY_DARK,
  PRIMARY_ORANGE_DARK
} from "../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../resources/styles/fontFamily";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  LogoImageContainer: {},
  fogotPassContainer: {
    marginTop: wp('5%'),
  },
  forgotPassText: {
    textAlign: "right",
    fontSize: FONT_SIZE_SMALL,
    color: GREY_DARK,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  },
  inputStyle: {
    borderBottomWidth: 0.6,
    borderColor: GREY_MEDIUM,
    fontFamily: FONT_FAMILY_NETTO_PRO,
    paddingRight:wp('20%'),
    paddingLeft:Platform.OS === 'ios' ? wp('1%'): 0,
    paddingBottom:Platform.OS === 'ios' ? 5 : 3,
    color:PRIMARY_ORANGE_DARK
  },
  imageLogo: {
    width: wp('25%'),
    height: wp('25%'),
    alignSelf: "center",
    marginTop: hp('10%'),
  },
  LogoTextOne: {
    color: WHITE_DARK,
    textAlign: "center",
    marginTop: hp('4%'),
    fontSize: FONT_SIZE_STANDARD_LARGE,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  },
  LogoTextTwo: {
    color: GREY_MEDIUM,
    opacity: 0.6,
    textAlign: "center",
    marginTop: hp('1%'),
    fontSize: FONT_SIZE_SMALL,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  },
  formContainer: {
    width: wp('90%'),
    alignSelf: "center",
    marginTop: hp('4%'),
  },
  inputLabelText: {
    fontSize: FONT_SIZE_EXTRA_SMALL,
    color: GREY_DARK,
  },
  inputFieldContainer: {
    marginTop: hp('1%'),
  },
  separator: {
    marginTop: hp('10%'),
  },
  IconBtn:{
    width:wp('20%'),
    height:wp('20%'),
    alignSelf:'center',
    marginTop:hp('5%')
  },
  BottomLinkContainer:{
    marginTop:hp('4%'),
    alignSelf:'center'
  },
  BottomLinkText:{
     color: GREY_DARK,
     textAlign:'center',
     fontFamily: FONT_FAMILY_NETTO_PRO,
     fontSize: FONT_SIZE_SMALL
  }
});
