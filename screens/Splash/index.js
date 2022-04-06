import React, { useState } from "react";
import { SafeAreaView, Text, Image, View } from "react-native";
import { styles } from "./style";

const Splash = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.imageContainer}>
        <Image
          source={require("../../assets/images/splashLogo.png")}
          style={styles.image}
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textnaturally}>natureAlly</Text>
        <Text style={styles.textnaturallysecond}>Aktiengesellschaft</Text>
      </View>
    </SafeAreaView>
  );
};

export default Splash;
