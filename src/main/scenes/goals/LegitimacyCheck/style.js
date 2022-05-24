import { StyleSheet, Platform } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
  BORDER_RADIUS_1
} from "resources/styles/typography";
import {
  WHITE_DARK,
  GREY_MEDIUM,
  GREY_DARK,
  BLACK,
  PINK,
} from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";

export const getStyles = (theme) =>
 StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  circlesContainer:{
    flexDirection:'row',
    marginLeft:-wp('7%'),
    marginTop:hp('2.5%'),
  },
  bigIcon:{
   width:wp('13%'),
   height:wp('13%'),   
  },
  smallIcon:{
   width:wp('10%'),
   height:wp('10%'),   
  },
  smallIconContainer:{
      justifyContent:'center',
      marginLeft:wp('1%')
  },
  largeIconContainer:{
    justifyContent:'center',
  },

  paragraphTextContainer: {
    width: wp("90%"),
    alignSelf: "center",
    marginTop: hp("8%"),
  },
  paragraphText: {
    color: theme.PRIMARY_TEXT_COLOR,
    fontSize: FONT_SIZE_SMALL,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  },
  innerTextContainer: {
    width: wp("85%"),
    alignSelf: "center",
    flexDirection: "row",
  },
  pointContainer: {},
  pointTextContainer: {},
  buttonContainer: {
    width: wp("90%"),
    alignSelf: "center",
    marginTop: hp("4%"),
  },
  containertwo:{
    marginTop:hp('8%'),
  },
  secondHeadingContainer:{
    width:wp('90%'),
    alignSelf:'center'
  },
  secondHeadingText:{
   color:theme.PRIMARY_TEXT_COLOR,
   fontFamily:FONT_FAMILY_NETTO_PRO,
   fontSize:FONT_SIZE_SMALL
  },
  btnSecondContainer:{
   marginTop:hp('2.5%'),
   width:wp('90%'),
   alignSelf:'center',
   flexDirection:'row',
   justifyContent:'space-between'
  },
  btnRowOne:{
   width:wp('43%')
  },
  btnRowTwo:{
    width:wp('43%'),
  },
  secondHeadingContainer2:{
    width:wp('90%'),
    alignSelf:'center',
    marginTop:hp('2%')
  },
  secondHeadingText2:{
    color:theme.PRIMARY_TEXT_COLOR,
    fontFamily:FONT_FAMILY_NETTO_PRO,
    fontSize:FONT_SIZE_SMALL
  },
  containerThree:{
    marginTop:hp('8%'),
    width:wp('90%'),
    alignSelf:'center'
  },
  thirdScreenParagraphContainer:{
   
  },
  thirdScreenParagraphText:{
    fontFamily:FONT_FAMILY_NETTO_PRO,
    fontSize:FONT_SIZE_SMALL,
    color:theme.PRIMARY_TEXT_COLOR,
    opacity:0.6,
    textAlign:'center'
  }
});
