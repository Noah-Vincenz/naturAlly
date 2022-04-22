import { StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL 
} from "../../../resources/styles/typography";
import { 
  WHITE_DARK,
  GREY_MEDIUM,
  GREY_DARK,
  BLACK
} from "../../../resources/styles/colours";

export const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: BLACK,
    flex: 1,
  },
  headerContainer: {
    marginTop: Platform.OS === 'ios'? hp('8%') : hp('3%'),
    width:wp('90%'),
    alignSelf:'center'
  },
  headingTextContainer:{
    width:wp('90%'),
    alignSelf:'center',
    marginTop:hp('3%')
  },
  textOne:{
    fontSize:FONT_SIZE_SMALL,
    fontFamily:'nettoPro',
    color:WHITE_DARK
  },
  textTwo:{
    fontSize:14,
    fontFamily:'nettoPro',
    color:GREY_MEDIUM,
    opacity:0.6
  },
  buttonContainer:{
    width:wp('90%'),
    alignSelf:'center',
    marginTop:hp('7%')
  },
  buttonInnerContainer:{

  }
});
