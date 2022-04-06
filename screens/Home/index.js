import React, { useState } from "react";
import { SafeAreaView, Text, Image, View, TextInput } from "react-native";
import { styles } from "./style";
import Header from "../../components/Header";

const Home = ({navigation}) => {
  console.log("hhhhhhhhhh",navigation)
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
                  source={require("../../assets/images/headerLogo.png")}
                  style={styles.image}
               />
            </View>
            <View style={styles.sideContentContainer}>
              <View style={styles.sideInnerContainer}>
                  <Text style={{color:"white",fontSize:14,fontFamily:'nettoPro'}}>naturAlly AG</Text>
                  <Text style={{color:'#FF7035',fontFamily:'nettoPro',fontSize:12}}>256.031 Follower:innen</Text>
                  <Text style={{color:'#FF7035',fontFamily:'nettoPro',fontSize:12}}>Heute 11:22</Text>
              </View>
            </View>
        </View> 
        <View style={styles.InnerCardContainerTwo}>
            <Text style={{color:'white',fontSize:12}}>Welcome <Text style={{color:'#FF7035'}}>Ally</Text> to the naturAlly universe. Learn more about our future together <Text style={{color:'#FF7035',textDecorationLine: 'underline'}}>HERE</Text>.</Text>
        </View>   
      </View>
    </View>
  );
}

export default Home

