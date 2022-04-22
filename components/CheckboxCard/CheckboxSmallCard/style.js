import { StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  BORDER_RADIUS_1 
} from "../../../resources/styles/typography";
import { GREY_EXTRA_DARK,WHITE_DARK } from "../../../resources/styles/colours";
import { FONT_SIZE_EXTRA_SMALL } from "../../../resources/styles/typography";
import { FONT_FAMILY_NETTO_PRO } from "../../../resources/styles/fontFamily";

export const styles = StyleSheet.create({
    Container:{
       backgroundColor:GREY_EXTRA_DARK,
       padding:wp('3%'),
       borderRadius: BORDER_RADIUS_1,
    },
    questionText:{
      fontSize:FONT_SIZE_EXTRA_SMALL,
      fontFamily:FONT_FAMILY_NETTO_PRO
    },
    checkboxMainContainer:{
        flexDirection:'row'
    },
    innerCircleContainer:{
       backgroundColor: WHITE_DARK, 
       width: wp('3%'), 
       height: wp('3%'), 
       borderRadius: wp('1.5%'), 
       alignSelf: 'center',
    }
});
