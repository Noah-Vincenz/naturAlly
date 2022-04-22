import { StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  FONT_SIZE_STANDARD_SMALL 
} from "../../resources/styles/typography";
import { 
  WHITE_DARK
} from "../../resources/styles/colours";

export const styles = StyleSheet.create({
    HeaderContainer: {
      
    },
    HeaderInnerContainer:{
      flexDirection:'row',
      justifyContent:'space-between',
      
    },
    imageIcon:{
        width:wp('12%'),
        height:wp('12%'),
    },
    imageContainer:{
      justifyContent:'center',
    },
    headingTextContainer:{
      justifyContent:'center',
    },
    headingText:{
      color:WHITE_DARK,
      fontSize:FONT_SIZE_STANDARD_SMALL,
      fontFamily:'nettoPro'
    },
    lastIconContainer:{
      justifyContent:'center',
    }
});