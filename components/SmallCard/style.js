import { StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  FONT_SIZE_EXTRA_SMALL,
  BORDER_RADIUS_1,
  FONT_SIZE_EXTRA_SMALL_2 
} from "../../resources/styles/typography";
import { 
  WHITE_DARK,
  GREY_MEDIUM,
  GREY_EXTRA_DARK_1,
  GREY_EXTRA_DARK
} from "../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../resources/styles/fontFamily";

export const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: GREY_EXTRA_DARK_1,
    borderColor: GREY_EXTRA_DARK,
    borderWidth: 1,
    padding: wp("4%"),
    borderRadius: BORDER_RADIUS_1,
  },
  innerContainer: {
    flexDirection: "row",
  },
  logoContainer: {
    justifyContent: "center",
  },
  imgLogo: {
    width: wp('8%'),
    height: wp('8%'),
  },
  nameContainer: {
    justifyContent: "center",
    marginLeft: wp('4%'),
  },
  textone: {
    fontSize: FONT_SIZE_EXTRA_SMALL,
    color: WHITE_DARK,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  },
  textTwo: {
    fontSize: FONT_SIZE_EXTRA_SMALL_2,
    color: GREY_MEDIUM,
    opacity: 0.6,
    fontFamily: FONT_FAMILY_NETTO_PRO,
    marginTop: hp('1%'),
  },
});
