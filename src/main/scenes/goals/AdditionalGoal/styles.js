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
  GREY_EXTRA_DARK_1
} from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";

export const getStyles = (theme) =>
 StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  inputStyle: {
    borderBottomWidth: 0.6,
    borderColor: theme.PRIMARY_TEXT_COLOR,
    fontFamily: FONT_FAMILY_NETTO_PRO,
    paddingRight: wp("20%"),
    //paddingLeft: Platform.OS === "ios" ? wp("1%") : wp('1%'),
    paddingBottom: Platform.OS === "ios" ? 5 : 3,
    color: PINK,
  },
  formContainer: {
    width: wp("90%"),
    alignSelf: "center",
    marginTop: hp("1%"),
  },
  inputFieldContainer: {
    marginTop: hp("1%"),
  },
  calenderInputContainer1:{
    borderBottomWidth:0.6,
    flexDirection:'row',
    justifyContent:'space-between',
    paddingRight:wp('2%'),
    height:Platform.OS === 'ios' ? hp('3%'):hp('5%')
 },
 calenderInputContainer: {
  width:wp('90%'),
  alignSelf:'center',
  marginTop:hp('4%')
},
 calenderContainer:{
  width:wp('92%'),
  paddingBottom:10,
  paddingTop:10,
  alignSelf:'center',
  backgroundColor: GREY_EXTRA_DARK_1,
  borderWidth:2,
  //borderColor:theme.PRIMARY_BORDER_COLOR
},
buttonContainer:{
  width:'90%',
  alignSelf:'center',
  marginTop:hp('7%')
},
});
