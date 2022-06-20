import { StyleSheet,Platform } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
// import { 
//   BORDER_RADIUS_1 
// } from "resources/styles/typography";
import { BORDER_RADIUS_1 } from "resources/styles/typography";

export const getStyles = (theme) =>
  StyleSheet.create({
  ButtonContainer: {},
  buttonInnerContainer: {
    height: Platform.OS === 'ios' ? hp('7%') : hp('8%'),
    justifyContent: "center",
    borderRadius: BORDER_RADIUS_1,
  },
  buttonText: {
    textAlign: "center",
  },
});
