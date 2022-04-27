import { Platform, StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
  BORDER_RADIUS_1 
} from "../../resources/styles/typography";
import { 
  WHITE_DARK,
  GREY_MEDIUM,
  GREY_DARK,
  PRIMARY_ORANGE_DARK,
  BLACK
} from "../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../resources/styles/fontFamily";


export const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: BLACK,
    flex: 1,
  },
  headerContainer: {
    marginTop: hp('3%'),
    width:wp('90%'),
    alignSelf:'center'
  },
  logoImageContainer: {
    marginTop: hp('5%'),
    alignSelf: "center",
  },
  imageLogo: {
    width: wp('50%'),
    height: wp('50%')
  },
  calenderInputContainer: {
      width:wp('90%'),
      alignSelf:'center',
      marginTop:hp('4%')
  },
  inputStyle: {
    borderBottomWidth: 0.6,
    borderColor: GREY_DARK,
    color: PRIMARY_ORANGE_DARK,
    fontFamily: FONT_FAMILY_NETTO_PRO,
    paddingRight:wp('20%'),
    paddingLeft:Platform.OS === 'ios' ? wp('1%'): 0,
    paddingBottom:Platform.OS === 'ios' ? 5 : 3
  },
  inputParagraphContainer: {
    width: wp('90%'),
    alignSelf: "center",
    marginTop: hp('1%'),
  },
  inputParagraphText: {
    color: GREY_MEDIUM,
    opacity: 0.6,
    fontSize: FONT_SIZE_EXTRA_SMALL,
  },
  ColorSelectionContainer: {
    width: wp('90%'),
    alignSelf: "center",
    marginTop: hp('3%'),
  },
  ColorSelectionText: {
    color: WHITE_DARK,
    fontSize: FONT_SIZE_SMALL,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  },
  ColorSelectionParagraphContainer: {
    width: wp('90%'),
    alignSelf: "center",
    marginTop: hp('1%'),
  },
  ColorSelectionParagraphText: {
    color: GREY_MEDIUM,
    opacity: 0.6,
    fontSize: FONT_SIZE_SMALL,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  },
  colorContainer: {
    width: wp('90%'),
    alignSelf: "center",
    flexDirection: "row",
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
    alignSelf: "center",
    marginTop: hp('3%'),
  },
  postcodeInputContainer:{
    marginTop: hp('2%'),
    width: wp('90%'),
    alignSelf: "center",
  },
  calenderContainer:{
    width:wp('95%'),
    paddingBottom:10,
    paddingTop:10,
    alignSelf:'center',
    backgroundColor: GREY_DARK,
  },
  calenderInputContainer1:{
     borderBottomWidth:0.6,
     flexDirection:'row',
     justifyContent:'space-between',
     paddingRight:wp('2%'),
     paddingLeft:wp('0.7%'),
     height:Platform.OS === 'ios' ? hp('3%'):hp('5%')
  }
});
