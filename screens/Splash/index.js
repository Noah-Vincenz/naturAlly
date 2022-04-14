import React, { useState } from "react";
import { SafeAreaView, Text, Image, View, ImageBackground } from "react-native";
import { styles } from "./style";

const Splash = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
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
        <Text style={styles.textnaturally}>natureAlly</Text>
        <Text style={styles.textnaturallysecond}>Aktiengesellschaft</Text>
      </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Splash;
