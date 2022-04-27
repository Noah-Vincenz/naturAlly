import React, { useState, useEffect } from "react";
import { SafeAreaView, Text, Image, View, ImageBackground } from "react-native";
import { styles } from "./style";
import { connect } from "react-redux";


const Splash = ({ navigation, theme }) => {
  useEffect(()=>{
   setTimeout(()=>{
     navigation.navigate("Login")
   },2000)
  },[])
  return (
    <SafeAreaView style={[styles.safeArea,{ backgroundColor: theme.PRIMARY_BACKGROUND_COLOR }]}>
      <ImageBackground
        source={require("../../assets/images/splash_background_one.png")}
        resizeMode="cover"
        style={{ flex: 1 }}
      >
      <View style={styles.imageContainer}>
        <Image
          source={require("../../assets/images/header_logo2.png")}
          style={styles.image}
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={[styles.textnaturally,{color:theme.PRIMARY_TEXT_COLOR}]}>natureAlly</Text>
        <Text style={[styles.textnaturallysecond,{color:theme.PRIMARY_TEXT_COLOR}]}>Aktiengesellschaft</Text>
      </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

const MapStateToProps = (state) => {
  return {
    theme: state.theme,
  };
};

export default connect(MapStateToProps)(Splash);
