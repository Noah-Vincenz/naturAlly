import React, { useState } from "react";
import {
  Image,
  Dimensions,
  TouchableOpacity
} from "react-native";
import { styles } from "./style";

const IconButton = ({
  btnIconPress
}) => {
  return (
    <TouchableOpacity 
      style={styles.ButtonContainer} 
      onPress={btnIconPress?btnIconPress:()=>console.log("hello")}
    >
      <Image 
        source={require("../../assets/images/next_btn_icon.png")}
        style={styles.imageIcon}
      />
    </TouchableOpacity>
  );
};



export default IconButton;

