import { Platform, StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  BORDER_RADIUS_1,
  BORDER_RADIUS_3
} from "resources/styles/typography";
import { 
  BLACK,
  GREY_EXTRA_DARK,
  GREY_EXTRA_DARK_1,
  PRIMARY_ORANGE_DARK,
  RED_FINANCE
} from "resources/styles/colours";
import { FONT_SIZE_EXTRA_SMALL } from 'resources/styles/typography';
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";


export const getStyles = (theme) =>
 StyleSheet.create({
  safeArea: {
    flex: 1
  },
  headerContainer: {
    marginTop: Platform.OS === 'ios'? hp('8%') : hp('3%') ,
    width:wp('90%'),
    alignSelf:'center'
  },
  smallCardContainer: {
    marginTop: hp('4%'),
    width: wp('90%'),
    alignSelf: "center",
  },
  riskProfilecard: {
    backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
    padding: hp('1.5%'),
    borderRadius: BORDER_RADIUS_1,
    width: wp('90%'),
    alignSelf: "center",
    marginTop: hp('4%'),
    flexDirection: "row",
    justifyContent: "space-between",
  },
  riskProfileTextContainer: {
    justifyContent: "center",
  },
  numberContainer: {
    backgroundColor: BLACK,
    width: wp('7%'),
    height: wp('7%'),
    justifyContent: "center",
    borderRadius: wp('3.5%'),
  },
  paragraphTextContainer: {
    width: wp('90%'),
    alignSelf: "center",
    marginTop: hp('2%'),
  },
  accessButtonContainer: {
    width: wp('90%'),
    alignSelf: "center",
    marginTop: hp('3%'),
  },
  completeRiskBtnContainer:{
    width: wp('90%'),
    alignSelf: "center",
    marginTop: hp('2%')
  },
  headerContainer: {
    marginTop: Platform.OS === 'ios'? hp('8%') : hp('3%') ,
    width:wp('90%'),
    alignSelf:'center'
  },
  textContainer: {
    width: wp('90%'),
    alignSelf: "center",
    marginTop: hp('2%'),
  },
  modalInnerContainer: {
    padding: wp('4%'),
    borderTopRightRadius: BORDER_RADIUS_3,
    borderTopLeftRadius: BORDER_RADIUS_3, 
  },
  containerOne: {
    flexDirection: "row",
    alignSelf: "center",
  },
  logoInnerContainer: {
    justifyContent: "center",
  },
  logoInnerTextContainer: {
    justifyContent: "center",
    width: wp('80%'),
    padding: wp('3%'),
  },
  riskProfileContainer: {
    marginTop: hp('1%'),
  },
  containerTwo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: hp('2%'),
    width:wp('90%'),
    alignSelf:'center',
  },
  containerThree: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: hp('2%'),
    width: wp('90%'),
    alignSelf: "center",
  },
  textNewContainer: {
    width:wp('90%'),
    alignSelf: "center",
    marginTop: hp('2%'),
  },
  doneBtnContainer: {
    width: wp('90%'),
    alignSelf: "center",
    marginTop: hp('3%'),
  },
  bottomTextContainer:{
    width:'90%',
    alignSelf:'center',
    marginTop:hp('4%')
  },
  bottomChartContainer:{
    width:wp('90%'),
    backgroundColor:'#141414',
    alignSelf:'center',
    marginTop:hp('2%'),
    flexDirection:'row',
    paddingTop:hp('2%'),
    paddingBottom:hp('2%'),
    borderRadius:BORDER_RADIUS_3,
    borderWidth:1,
    borderColor:'#262626'
  },
  dotText:{
    fontSize:10,
    color:theme.PRIMARY_TEXT_COLOR,
    fontFamily:FONT_FAMILY_NETTO_PRO
  },
  dotTextContainer1:{
    width:wp('3%'),
    height:wp('3%'),
    backgroundColor:theme.PRIMARY_BLUE,
    borderRadius:wp('1.5%')
  },
  dotTextContainer2:{
    width:wp('3%'),
    height:wp('3%'),
    backgroundColor:PRIMARY_ORANGE_DARK,
    borderRadius:wp('1.5%')
  },
  dotTextContainer3:{
    width:wp('3%'),
    height:wp('3%'),
    backgroundColor:theme.PRIMARY_YELLOW,
    borderRadius:wp('1.5%')
  },
  dotTextContainer4:{
    width:wp('3%'),
    height:wp('3%'),
    backgroundColor:RED_FINANCE,
    borderRadius:wp('1.5%')
  },
  dotTextContainer5:{
    width:wp('3%'),
    height:wp('3%'),
    backgroundColor:theme.PRIMARY_GREEN,
    borderRadius:wp('1.5%')
  },
  textContainer:{
    marginLeft:wp('1%'),
    width:wp('43%'),
    paddingLeft:wp('1%'),
  }
});
