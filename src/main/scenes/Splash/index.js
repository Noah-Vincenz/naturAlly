import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import {
  SafeAreaView,
  Text,
  Image,
  View,
  ImageBackground,
  StyleSheet,
} from "react-native";
import { getStyles } from "./style";

export const Splash = ({ navigation }) => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  return (
    <SafeAreaView style={styles.safeArea}>
      <ImageBackground
        source={require("resources/img/splash-background.png")}
        resizeMode="cover"
        style={{ flex: 1 }}
      >
        <View style={styles.imageContainer}>
          {theme.mode === "Dark" ? (
            <Image
              source={require("resources/img/naturAlly-logo-dark.png")}
              style={styles.image}
            />
          ) : (
            <Image
              source={require("resources/img/naturAlly-logo-light.png")}
              style={styles.image}
            />
          )}
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textnaturally}>naturAlly</Text>
          <Text style={styles.textnaturallysecond}>Aktiengesellschaft</Text>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};
