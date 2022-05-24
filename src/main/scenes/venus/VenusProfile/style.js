import { Platform, StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  BORDER_RADIUS_1,
  BORDER_RADIUS_3
} from "resources/styles/typography";
import { 
  BLACK,
  GREY_EXTRA_DARK,
  GREY_EXTRA_DARK_1
} from "resources/styles/colours";

export const getStyles = (theme) =>
 StyleSheet.create({
  safeArea: {
    flex: 1,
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
  NumberContainer: {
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
  AccessbuttonContainer: {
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
  RiskProfileContainer: {
    marginTop: hp('1%'),
  },
  containertwo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: hp('2%'),
    width:wp('90%'),
    alignSelf:'center',
  },
  containerthree: {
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
  DoneBtnContainer: {
    width: wp('90%'),
    alignSelf: "center",
    marginTop: hp('3%'),
  },
});
