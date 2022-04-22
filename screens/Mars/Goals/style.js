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
  BLACK,
  PINK
} from "../../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../../resources/styles/fontFamily";

export const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: BLACK,
    flex: 1,
  },
  headerContainer: {
    marginTop: Platform.OS === 'ios'? hp('8%') : hp('3%') ,
    width:wp('90%'),
    alignSelf:'center',
  },
  headingTextContainer:{
    marginTop:hp('3.5%'),
    width:wp('90%'),
    alignSelf:'center'
  },
  headingText:{
     color:WHITE_DARK,
     fontSize: FONT_SIZE_SMALL,
     fontFamily:FONT_FAMILY_NETTO_PRO,
  },
  paragraphTextContainer:{
    width:wp('90%'),
    alignSelf:'center',
    marginTop:hp('1.3%'),
  },
  paragraphText:{
    color:WHITE_DARK,
    fontSize: FONT_SIZE_EXTRA_SMALL,
    fontFamily:FONT_FAMILY_NETTO_PRO,
    opacity:0.8
  },
  innerTextContainer:{
    width:wp('80%'),
    alignSelf:'center',
    flexDirection:'row'
  },
  pointContainer:{

  },
  pointTextContainer:{
    
  },
  myFamilyContainer:{
    width:wp('90%'),
    alignSelf:'center',
    marginTop:hp('3%')
  },
  myFamilyText:{
    fontFamily:FONT_FAMILY_NETTO_PRO,
    color:WHITE_DARK,
    fontSize:FONT_SIZE_SMALL
  },
  cardCheboxContainer:{
    width:wp('90%'),
    alignSelf:'center',  
    flexDirection:'row',
    justifyContent:'space-between',
    marginTop:hp('2%')
  },
  buttonContainer:{
    width:wp('90%'),
    alignSelf:'center',
    marginTop:hp('4%')
  }
});
