import { Platform, StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  BORDER_RADIUS_1
} from "../../../resources/styles/typography";
import { 
  BLACK,
  GREY_EXTRA_DARK,
  GREY_EXTRA_DARK_1
} from "../../../resources/styles/colours";

export const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: BLACK,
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
    backgroundColor: GREY_EXTRA_DARK_1,
    borderColor: GREY_EXTRA_DARK,
    borderWidth: 1,
    padding: hp('1.5%'),
    borderRadius: BORDER_RADIUS_1,
    width: wp('90%'),
    alignSelf: "center",
    marginTop: hp('1%'),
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
  }
});
