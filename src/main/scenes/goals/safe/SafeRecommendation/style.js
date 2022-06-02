import { StyleSheet, Platform } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
  BORDER_RADIUS_1,
  BORDER_RADIUS_3,
  BORDER_RADIUS_5,
  BORDER_RADIUS_4
} from "resources/styles/typography";
import {
  WHITE_DARK,
  GREY_MEDIUM,
  GREY_DARK,
  BLACK,
  GREY_EXTRA_DARK_1,
  GREY_EXTRA_DARK,
  PINK,
  PRIMARY_ORANGE_DARK,
  BLACK_SHADE_1,
} from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";

export const getStyles = (theme) => 
StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  headerContainer: {
    marginTop: Platform.OS === "ios" ? hp("8%") : hp("3%"),
    width: wp("96%"),
    alignSelf:'center'
  },
  headingTextContainer: {
    marginTop: hp("3.5%"),
    width: wp("90%"),
    alignSelf: "center",
  },
  headingText: {
    color: theme.PRIMARY_TEXT_COLOR,
    fontSize: FONT_SIZE_SMALL,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  },
  cardContainer:{
    backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
    borderColor: theme.SECONDARY_BACKGROUND_COLOR,
    borderWidth: 1,
    padding: wp("4%"),
    borderRadius: BORDER_RADIUS_1, 
    width:wp('90%'),
    alignSelf:'center',
    marginTop:hp('2%')  
  },
  cardRow1:{
      flexDirection:'row',
      width:wp('80%'),
      alignSelf:'center'
  },
  middleTextContainer:{
     alignSelf:'center',
     marginTop:hp('2%')  
  },
  buttonContainer:{
    width: wp("90%"),
    alignSelf: "center",
    marginTop: hp("5%")
  },
  bottomParagraphContainer:{
    alignSelf:'center',
    width:wp('90%'),
    marginTop:hp('3%')
  },
  modelInnerContainer:{
      width:wp('100%'),
      alignSelf:'center',
      backgroundColor:"#252627", 
      position:'absolute',
      bottom:0,
      height:hp('34%'),
      paddingTop:hp('3%'),
      borderTopRightRadius:BORDER_RADIUS_4,
      borderTopLeftRadius:BORDER_RADIUS_4,
      borderTopWidth:2,
      borderLeftWidth:2,
      borderRightWidth:2,
      borderTopColor:theme.PRIMARY_BORDER_COLOR,
      borderLeftColor:theme.PRIMARY_BORDER_COLOR,
      borderRightColor:theme.PRIMARY_BORDER_COLOR
  },
  modelbuttonContainer:{
    width:wp('90%'),
    alignSelf:'center',
    flexDirection:'row',
    justifyContent:'space-between',
    marginTop:hp('2%')
  }
});
