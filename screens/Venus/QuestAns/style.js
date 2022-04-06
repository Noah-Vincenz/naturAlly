import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "black",
    flex: 1,
  },
  headerContainer: {
    marginTop: 30,
  },
  headingTextContainer:{
    width:'90%',
    alignSelf:'center',
    marginTop:30
  },
  textOne:{
    fontSize:16,
    fontFamily:'nettoPro',
    color:'white'
  },
  textTwo:{
    fontSize:14,
    fontFamily:'nettoPro',
    color:'#C4C4C4',
    opacity:0.6
  },
  checkboxContainer:{
      marginTop:30,
      width:'90%',
      alignSelf:'center'
  },
  headingTextContainerTwo:{
      width:'90%',
      alignSelf:'center',
      marginTop:20
  },
  headingText:{
     fontFamily:'nettoPro',
     fontSize:16,
     color:'white' 
  },
  CheckboxContainer:{
    backgroundColor:'red',
    width:'90%',
    alignSelf:'center',
    marginTop:20,
    padding:10,
    borderRadius:10
  },
  innerTextHeadingContainer:{
    marginTop:10
  },
  innerTextHeading:{
    fontFamily:'nettoPro',
    fontSize:14,
    color:'white',
    marginLeft:6 
  },
  Textcheckboxcontainer:{
    flexDirection:'row',
    marginTop:10,
    borderBottomWidth:0.6,
    paddingBottom:10,
    borderBottomColor:'#737373'
  },
  checkboxText:{
    fontFamily:'nettoPro',
    fontSize:14,
    color:'#737373',
    marginLeft:10
  },
  buttonContainer:{
      width:'90%', 
      alignSelf:'center',
      flexDirection:'row',
      justifyContent:'flex-end',
      marginTop:20
  },
  buttonInnerContainer:{
    width:'45%'
  }
});
