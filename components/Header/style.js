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
    },
    imageIcon:{
        width:wp('12%'),
        height:wp('12%'),
        marginLeft:wp('5%')
    },
    imageContainer:{
      justifyContent:'center',
      width:wp("30%"),
    },
    headingTextContainer:{
      justifyContent:'center',
      width:wp("70%")
    },
    headingText:{
      color:WHITE_DARK,
      marginLeft:wp('12%'),
      fontSize:FONT_SIZE_STANDARD_SMALL,
      fontFamily:'nettoPro'
    }
});