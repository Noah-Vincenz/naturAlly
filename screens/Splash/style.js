import { StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  FONT_SIZE_LARGE,
  FONT_SIZE_SMALL 
} from "../../resources/styles/typography";
import { 
  WHITE_DARK,
  GREY_MEDIUM 
} from "../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../resources/styles/fontFamily";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "black",
  },
  image: {
    width: wp('50%'),
    height: wp('50%'),
    alignSelf: "center",
    position: "relative",
  },
  imageContainer: {
    marginTop: hp('20%'),
  },
  textContainer: {
    position: "relative",
  },
  textnaturally: {
    fontSize: FONT_SIZE_LARGE,
    color: WHITE_DARK,
    textAlign: "center",
    fontFamily: FONT_FAMILY_NETTO_PRO,
    marginTop: wp('5%'),
  },
  textnaturallysecond: {
    fontSize: FONT_SIZE_SMALL,
    color: GREY_MEDIUM,
    textAlign: "center",
    fontFamily: FONT_FAMILY_NETTO_PRO,
  },
});
