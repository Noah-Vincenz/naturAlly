import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";
import { styles } from "./style";

const Button = ({
  backgroundColor,
  btnTitle,
  onPressData,
  btnTextColor,
  fontSize,
  fontFamily,
  borderWidth,
  borderColor
}) => {
  return (
    <View style={styles.ButtonContainer}>
      <TouchableOpacity
        style={[
          styles.buttonInnerContainer,
          { 
            backgroundColor: backgroundColor,
            borderWidth:borderWidth,
            borderColor:borderColor 
          },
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
