import { StyleSheet,Platform } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  BORDER_RADIUS_3
} from "../../../resources/styles/typography";
import { 
  BLACK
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
