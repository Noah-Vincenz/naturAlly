// import React from 'react';
// import { Text, View, StyleSheet, ActivityIndicator } from 'react-native';
// import { GREY_EXTRA_LIGHT, GREY_DARK } from 'resources/styles/colours.js'
// import { BLACK } from '../resources/styles/colours';

// export function SplashScreen() {
//     return (
//         <View style={styles.activityIndicator}>
//             <ActivityIndicator size='large' color={GREY_EXTRA_LIGHT} />
//         </View>
//     );
// }


// const styles = StyleSheet.create({
//     activityIndicator: {
//         position: 'absolute',
//         left: 0,
//         right: 0,
//         top: 0,
//         bottom: 0,
//         alignItems: 'center',
//         justifyContent: 'center'
//     }
// })
import React, { useState, useEffect } from "react";
import { SafeAreaView, Text, Image, View, ImageBackground, StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { FONT_FAMILY_NETTO_PRO } from "../resources/styles/fontfamily.js";
import { FONT_SIZE_LARGE, FONT_SIZE_SMALL } from "../resources/styles/typography.js";

export const SplashScreen = ({ navigation, theme }) => {
//   useEffect(()=>{
//    setTimeout(()=>{
//      navigation.navigate("Login")
//    },2000)
//   },[])
  return (
    <SafeAreaView style={styles.safeArea}>
      <ImageBackground
        source={require("../resources/img/splash-background.png")}
        resizeMode="cover"
        style={{ flex: 1 }}
      >
      <View style={styles.imageContainer}>
        <Image
          source={require("../resources/img/naturAlly-logo-dark.png")}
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


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  image: {
    width: wp('50%'),
    height: wp('50%'),
    alignSelf: "center",
    position: "relative",
  },
  imageContainer: {
    marginTop: hp('20%'),
  },
  textContainer: {
    position: "relative",
  },
  textnaturally: {
    fontSize: FONT_SIZE_LARGE,
    textAlign: "center",
    fontFamily: FONT_FAMILY_NETTO_PRO,
    marginTop: wp('5%'),
  },
  textnaturallysecond: {
    fontSize: FONT_SIZE_SMALL,
    textAlign: "center",
    fontFamily: FONT_FAMILY_NETTO_PRO,
  },
});
