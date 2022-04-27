import { StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  FONT_SIZE_SMALL,
  BORDER_RADIUS_1,
  BORDER_RADIUS_2 
} from "../../resources/styles/typography";
import { 
  WHITE_DARK,
  GREY_DARK,
  BLACK,
  PRIMARY_ORANGE_DARK ,
  GREY_EXTRA_DARK_1
} from "../../resources/styles/colours";


export const styles = StyleSheet.create({
    SafeArea: {
       flex:1,
       backgroundColor: BLACK
    },
    HeaderContainer:{
      marginTop: Platform.OS === 'ios'? hp('8%') : hp('3%') ,
      width:wp('90%'),
      alignSelf:'center'  
    },
    TextAreaContainer:{
      marginTop:hp('3%'),
      width:wp('90%'),
      alignSelf:'center'
    },
    TextArea:{
      borderWidth:1,
      borderColor:GREY_DARK,
      opacity:0.5,
      color:GREY_DARK,
      borderRadius:BORDER_RADIUS_1,
      paddingBottom:hp('7%'),
      paddingLeft:wp('4%')
    },
    buttonToggleContainer:{
      width:wp('90%'),
      marginTop:hp('3%'),
      flexDirection:'row',
      alignSelf:'center'
    },
    CHANNELContainer:{
      backgroundColor:PRIMARY_ORANGE_DARK,
      width:wp('45%'),
      height:hp('6%'),
      justifyContent:'center',
      borderRadius:BORDER_RADIUS_2, 
    },
    CHANNELText:{
      textAlign:'center',
      color: WHITE_DARK,
      fontFamily:'nettoPro',
      fontSize:FONT_SIZE_SMALL
    },
    EVENTContainer:{
     backgroundColor:GREY_EXTRA_DARK_1,
     width:wp('45%'),
     height:hp('6%'),
     justifyContent:'center',
     borderRadius:BORDER_RADIUS_2, 
    },
    EVENTText:{
      textAlign:'center',
      color:WHITE_DARK,
      fontFamily:'nettoPro',
      fontSize:FONT_SIZE_SMALL
    },
    cardContainer:{
      marginTop:hp('3%'),
      width:wp('90%'),
      borderWidth:1,
      borderColor:GREY_DARK,
      alignSelf:'center',
      borderRadius:BORDER_RADIUS_1
    },
    InnerCardContainer:{
      flexDirection:'row',
      backgroundColor:GREY_EXTRA_DARK_1,
      padding:wp('3%'),
      borderTopLeftRadius:BORDER_RADIUS_1,
      borderTopRightRadius:BORDER_RADIUS_1
    },
    ImageContainer:{
     justifyContent:'center'
    },
    image:{
      width:wp('8%'),
      height:wp('8%') 
    },
    sideContentContainer:{
      justifyContent:'center'
    },
    sideInnerContainer:{
      marginLeft:wp('3%')
    },
    InnerCardContainerTwo:{
      padding:wp('3%')
    }
});