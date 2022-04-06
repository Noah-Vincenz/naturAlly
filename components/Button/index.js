import React, { useState } from "react";
import {
  View,
  Image,
  Dimensions,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import { styles } from "./style";

const WIDTH = Dimensions.get("window").width;
const HEIGHT = Dimensions.get("window").height;

const Button = ({
  backgroundColor,
  btnTitle,
  onPressData,
  btnTextColor,
  fontSize,
  fontFamily,
}) => {
  return (
    <View style={styles.ButtonContainer}>
      <TouchableOpacity
        style={[
          styles.buttonInnerContainer,
          { backgroundColor: backgroundColor },
        ]}
        onPress={onPressData}
      >
        <Text
          style={[
            styles.buttonText,
            { color: btnTextColor, fontSize: fontSize, fontFamily: fontFamily },
          ]}
        >
          {btnTitle}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Button;
