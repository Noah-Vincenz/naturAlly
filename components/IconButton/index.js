import React, { useState } from "react";
import {
  View,
  Image,
  Dimensions,
  Platform,
  StyleSheet,
  TouchableOpacity
} from "react-native";
import { styles } from "./style";

const WIDTH = Dimensions.get("window").width;
const HEIGHT = Dimensions.get("window").height;

const IconButton = ({
  btnIconPress
}) => {
  return (
    <TouchableOpacity 
      style={styles.ButtonContainer} 
      onPress={btnIconPress?btnIconPress:()=>console.log("hello")}
    >
      <Image 
        source={require("../../assets/images/nxtBtnIcon.png")}
        style={styles.imageIcon}
      />
    </TouchableOpacity>
  );
};



export default IconButton;

