import React, { useState } from "react";
import { SafeAreaView, Text, Image, View, TextInput } from "react-native";
import { styles } from "./style";
import Header from "../../components/Header";
import { 
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_EXTRA_SMALL_2 
} from "../../resources/styles/typography";
import { 
  WHITE_DARK,
  PRIMARY_ORANGE_DARK 
} from "../../resources/styles/colours";


const Home = ({navigation}) => {
  return (
    <View style={styles.SafeArea}>
      <View style={styles.HeaderContainer}>
        <Header 
          textData="Home"
          drawerMethod={()=>navigation.openDrawer()}
          showLogo={true}
        />
      </View>
      <View style={styles.TextAreaContainer}>
        <TextInput 
          multiline={true}
          numberOfLines={4}
          style={styles.TextArea}
          placeholder="What would you like to share?"
          placeholderTextColor="#4F4F4F"
        />
      </View>
      <View style={styles.buttonToggleContainer}>
        <View style={styles.CHANNELContainer}>
            <Text style={styles.CHANNELText}>CHANNEL</Text>
        </View>
        <View style={styles.EVENTContainer}>
            <Text style={styles.EVENTText}>EVENT</Text>
        </View>
      </View>
    
      <View style={styles.cardContainer}>
        <View style={styles.InnerCardContainer}>
            <View style={styles.ImageContainer}>
               <Image 
                  source={require("../../assets/images/header_logo.png")}
                  style={styles.image}
               />
            </View>
            <View style={styles.sideContentContainer}>
              <View style={styles.sideInnerContainer}>
                  <Text style={{color:WHITE_DARK,fontSize:FONT_SIZE_EXTRA_SMALL,fontFamily:'nettoPro'}}>naturAlly AG</Text>
                  <Text style={{color:PRIMARY_ORANGE_DARK,fontFamily:'nettoPro',fontSize:FONT_SIZE_EXTRA_SMALL_2}}>256.031 Follower:innen</Text>
                  <Text style={{color:PRIMARY_ORANGE_DARK,fontFamily:'nettoPro',fontSize:FONT_SIZE_EXTRA_SMALL_2}}>Heute 11:22</Text>
              </View>
            </View>
        </View> 
        <View style={styles.InnerCardContainerTwo}>
            <Text style={{color:WHITE_DARK,fontSize:FONT_SIZE_EXTRA_SMALL_2}}>Welcome <Text style={{color:PRIMARY_ORANGE_DARK}}>Ally</Text> to the naturAlly universe. Learn more about our future together <Text style={{color:PRIMARY_ORANGE_DARK,textDecorationLine: 'underline'}}>HERE</Text>.</Text>
        </View>   
      </View>
    </View>
  );
}

export default Home

