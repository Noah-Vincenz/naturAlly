import React, { useState } from "react";
import { SafeAreaView, Text, Image, View, TextInput, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { 
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL_2 
} from "resources/styles/typography";
import { 
  WHITE_DARK,
  PRIMARY_ORANGE_DARK,
  GREY_DARK,
  GREY_EXTRA_DARK_1 
} from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';


export const HomeScreen = ({navigation}) => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);

  return (
    <View style={styles.SafeArea}>
      <ScrollView>
      <View style={styles.TextAreaContainer}>
        <TextInput 
          multiline={true}
          numberOfLines={4}
          style={styles.TextArea}
          placeholder="What would you like to share?"
          placeholderTextColor={theme.PRIMARY_TEXT_COLOR}
          textAlignVertical= 'top'
        />
      </View>
      <View style={styles.buttonToggleContainer}>
        <TouchableOpacity style={styles.CHANNELContainer}>
            <Text style={styles.CHANNELText}>CHANNEL</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.EVENTContainer}>
            <Text style={styles.EVENTText}>EVENT</Text>
        </TouchableOpacity>
      </View>
    
      <View style={styles.cardContainer}>
        <View style={styles.InnerCardContainer}>
            <View style={styles.ImageContainer}>
               <Image 
                  source={require("resources/img/naturAlly-logo-dark.png")}
                  style={styles.image}
               />
            </View>
            <View style={styles.sideContentContainer}>
              <View style={styles.sideInnerContainer}>
                  <Text style={{color:theme.PRIMARY_TEXT_COLOR,fontSize:FONT_SIZE_EXTRA_SMALL,fontFamily:FONT_FAMILY_NETTO_PRO,opacity:0.6}}>naturAlly AG</Text>
                  <Text style={{color:theme.ORANGE,fontFamily:FONT_FAMILY_NETTO_PRO,fontSize:FONT_SIZE_EXTRA_SMALL_2}}>256.031 Follower:innen</Text>
                  <Text style={{color:theme.ORANGE,fontFamily:FONT_FAMILY_NETTO_PRO,fontSize:FONT_SIZE_EXTRA_SMALL_2}}>Heute 11:22</Text>
              </View>
            </View>
        </View> 
        <View style={styles.InnerCardContainerTwo}>
            <Text style={{color:theme.PRIMARY_TEXT_COLOR,fontSize:FONT_SIZE_EXTRA_SMALL_2,opacity:0.8}}>Welcome <Text style={{color:theme.ORANGE}}>Ally</Text> to the naturAlly universe. Learn more about our future together <Text style={{color:PRIMARY_ORANGE_DARK,textDecorationLine: 'underline'}}>HERE</Text>.</Text>
        </View>   
      </View>
      </ScrollView>
    </View>
  );
}

<<<<<<< HEAD
const getStyles = theme =>
  StyleSheet.create({
    parentContainer: {
      flex: 1,
      backgroundColor: theme.PRIMARY_BACKGROUND_COLOR,
    },
    mainContainer: {
      flex: 1,
      alignItems: 'center',
    },
    postContainer: {
      borderRadius: 5,
      width: '95%',
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
      height: '25%',
      marginVertical: '2%',
      alignItems: 'center',
      padding: '1%',
    },
    textInput: {
      width: '100%',
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
    },
    shareButton: {
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
      borderRadius: 5,
      width: '100%',
      marginVertical: '1%',
      position: 'absolute',
      bottom: 0,
      paddingHorizontal: '10%',
      paddingVertical: '2%',
      flex: 1,
      resizeMode: 'contain',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderWidth: 0.5,
    },
    buttonText: {
      textAlign: 'center',
      color: theme.PRIMARY_TEXT_COLOR,
=======
const getStyles = (theme) =>
 StyleSheet.create({
    SafeArea: {
       flex:1,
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
      color:theme.PRIMARY_TEXT_COLOR,
      borderRadius:10,
      height:hp('15%'),
      paddingLeft:10
    },
    buttonToggleContainer:{
      width:wp('90%'),
      marginTop:hp('3%'),
      //flexDirection:'row',
      alignSelf:'center'
    },
    CHANNELContainer:{
      backgroundColor:theme.ORANGE,
      height:hp('8%'),
      justifyContent:'center',
      borderRadius:10, 
>>>>>>> 71640c5 (commited changes given by client)
    },
    CHANNELText:{
      textAlign:'center',
      color: WHITE_DARK,
      fontFamily:'nettoPro',
      fontSize:FONT_SIZE_SMALL
    },
    EVENTContainer:{
     backgroundColor:theme.ORANGE,
    // width:wp('45%'),
     marginTop:hp('1.5%'),
     height:hp('8%'),
     justifyContent:'center',
     borderRadius:10, 
    },
    EVENTText:{
      textAlign:'center',
      color:theme.PRIMARY_TEXT_COLOR,
      fontFamily:'nettoPro',
      fontSize:FONT_SIZE_SMALL
    },
    cardContainer:{
      marginTop:hp('3%'),
      width:wp('90%'),
      borderWidth:1,
      borderColor:GREY_DARK,
      alignSelf:'center',
      borderRadius:10
    },
    InnerCardContainer:{
      flexDirection:'row',
      backgroundColor:GREY_EXTRA_DARK_1,
      padding:wp('3%'),
      borderTopLeftRadius:10,
      borderTopRightRadius:10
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
