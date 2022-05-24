import { StyleSheet, Platform } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
} from "resources/styles/typography";
import {
  WHITE_DARK,
  GREY_MEDIUM,
  GREY_DARK,
  BLACK,
  PINK,
  GREY_EXTRA_DARK_1,
  GREY_EXTRA_DARK
} from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { BORDER_RADIUS_1 } from "../../../resources/styles/typography";

export const getStyles = (theme) =>
 StyleSheet.create({
  safeArea: {
    flex: 1,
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
  buttonsContainer:{
     width:wp('90%'),
     alignSelf:'center',
     marginTop:hp('3%'),
  },
  innerButtonRow:{
      backgroundColor:theme.TERTIARY_BACKGROUND_COLOR,
      borderRadius:BORDER_RADIUS_1,
      flexDirection:'row',
      alignSelf:'center',
      height:hp('7%'),
      marginTop:hp('1%'),
      marginBottom:hp('1%')
  },
  innerButtonRow1:{
   //backgroundColor:'blue',
   width:wp('70%'),
   justifyContent:'center'
  },
  innerButtonRow2:{
    //marginRight:20,
    width:wp('20%'),
    justifyContent:'center'
    //backgroundColor:'green'
  },
  btnText1:{marginLeft:wp('3%'),fontSize:FONT_SIZE_EXTRA_SMALL,color:theme.PRIMARY_TEXT_COLOR,opacity:0.6},
  btnText2:{marginRight:wp('3%'),textAlign:'right',color:theme.PRIMARY_TEXT_COLOR,opacity:0.6},
  buttonContainer: {
    width: wp('90%'),
    alignSelf: 'center',
    marginTop: hp('4%'),
  },
});
