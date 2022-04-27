import { StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  FONT_SIZE_STANDARD_SMALL,
  FONT_SIZE_STANDARD_SMALL_1 
} from "../../resources/styles/typography";
import { 
  WHITE_DARK,
  GREY_EXTRA_DARK_1,
  GREY_MEDIUM_1
} from "../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../resources/styles/fontFamily";

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: GREY_MEDIUM_1,
  },
  LogoContainer: {
    backgroundColor:GREY_EXTRA_DARK_1,
    height: hp('22%'),
    justifyContent: "center",
  },
  logoSidebar: {
    width: wp('25%'),
    height: wp('25%'),
    alignSelf: "center",
  },
  MenuContainer: {},
  MenuRow: {
    backgroundColor: GREY_MEDIUM_1,
    padding: wp('2.8%'),
  },
  MenuRowText: {
    color: WHITE_DARK,
    fontFamily: FONT_FAMILY_NETTO_PRO,
    fontSize: FONT_SIZE_STANDARD_SMALL_1,
  },
  bottomTextLogoContainer: {
    flexDirection: "row",
    alignSelf: "center",
    marginTop: hp('6%'),
  },
  logoBottomContainer: {
    justifyContent: "center",
  },
  buttomLogo: {
    width: wp('10%'),
    height: wp('10%'),
  },
  bottomText: {
    fontSize: FONT_SIZE_STANDARD_SMALL,
    fontFamily: FONT_FAMILY_NETTO_PRO,
    color: WHITE_DARK,
  },
  BottomTextContainer: {
    justifyContent: "center",
    marginLeft: wp('3%'),
  },
});
