import { Platform, StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  BORDER_RADIUS_1,
  BORDER_RADIUS_3
} from "resources/styles/typography";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";

import { 
  BLACK,
  GREY_EXTRA_DARK,
  GREY_EXTRA_DARK_1
} from "resources/styles/colours";
import { FONT_SIZE_SMALL } from "resources/styles/typography";

export const getStyles = (theme) =>
 StyleSheet.create({
  container: {
    flex: 1,
    //backgroundColor: '#ffffff',
  },
  stepIndicator: {
    paddingTop:10,
    marginVertical: 10,
    width:wp('100%')
  },
  page: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:'grey'
  },
  stepLabel: {
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '500',
    color: '#999999',
  },
  stepLabelSelected: {
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '500',
    color: '#4aae4f',
  },
  profileTextConatiner:{
   width:wp('80%'),
   alignSelf:'center',
   marginTop:hp('2%')
  },
  profileText:{
    color:'#F7F7F7',
    fontSize:FONT_SIZE_SMALL,
    fontFamily:FONT_FAMILY_NETTO_PRO
  },
  answerText:{
    color:theme.PRIMARY_TEXT_COLOR,
    marginLeft:wp('3%')
  },
  cardContainer:{
    //backgroundColor:'grey',
    width:wp('94%'),
    alignSelf:'center',
    marginTop:hp('3%')
  },
  cardInnerContainer:{
    backgroundColor:'#141414',
    padding:wp('3%'),
    marginTop:hp('1%'),
    borderRadius:BORDER_RADIUS_1
  },
  cardInnerContainer1:{
    flexDirection:'row',
    borderTopWidth:1,
    borderColor:'#262626',
    paddingBottom:hp('2%'),
    paddingTop:hp('2%')
  },
  questionText:{
    color:theme.PRIMARY_TEXT_COLOR,
    fontFamily:FONT_FAMILY_NETTO_PRO,
    fontSize:FONT_SIZE_SMALL,
    marginLeft:wp('1%')
  },
  buttonContainer:{
    width:wp('94%'), 
    alignSelf:'center',
    flexDirection:'row',
    justifyContent:'flex-end',
    marginTop:hp('2%'),
    marginBottom:hp('2%')
  },
  buttonInnerContainer:{
    width: wp('45%')
  },


  stepLabel: {
    fontSize: 12,
   
    color: 'red',
  },
  stepLabelSelected: {
    fontSize: 12,
    
    
    color: 'grey',
  },
});
