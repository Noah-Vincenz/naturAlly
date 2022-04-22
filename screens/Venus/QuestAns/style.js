import { StyleSheet,marginTop } from "react-native";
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
    marginTop: Platform.OS === 'ios'? hp('8%') : hp('3%') ,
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
  checkboxContainer:{
      marginTop:hp('3%'),
      width:wp('90%'),
      alignSelf:'center'
  },
  headingTextContainerTwo:{
      width:wp('90%'),
      alignSelf:'center',
      marginTop:hp('2%')
  },
  headingText:{
     fontFamily:'nettoPro',
     fontSize:FONT_SIZE_SMALL,
     color:WHITE_DARK
  },
  CheckboxContainer:{
    width:wp('90%'),
    alignSelf:'center',
  },
  innerTextHeadingContainer:{
    marginTop:hp('1%')
  },
  innerTextHeading:{
    fontFamily:'nettoPro',
    fontSize:FONT_SIZE_EXTRA_SMALL,
    color:WHITE_DARK,
    marginLeft:wp('2%') 
  },
  Textcheckboxcontainer:{
    flexDirection:'row',
    marginTop:hp('1%'),
    borderBottomWidth:0.6,
    paddingBottom:hp('2%'),
    borderBottomColor:GREY_DARK
  },
  checkboxText:{
    fontFamily:'nettoPro',
    fontSize:14,
    color:GREY_MEDIUM,
    marginLeft:wp('3%')
  },
  buttonContainer:{
      width:wp('90%'), 
      alignSelf:'center',
      flexDirection:'row',
      justifyContent:'flex-end',
      marginTop:hp('2%')
  },
  buttonInnerContainer:{
    width: wp('43%')
  },
  cardCheckboxContainer:{
    width:wp('90%'),
    alignSelf:'center',
  }
});
