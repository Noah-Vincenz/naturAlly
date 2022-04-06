import React, { useState } from "react";
import {
  View,
  Image,
  Dimensions,
  Platform,
  StyleSheet
} from "react-native";
import { styles } from "./style";

const WIDTH = Dimensions.get("window").width;
const HEIGHT = Dimensions.get("window").height;

const IconButton = () => {
  return (
    <View style={styles.ButtonContainer}>
      <Image 
        source={require("../../assets/images/nxtBtnIcon.png")}
        style={styles.imageIcon}
      />
    </View>
  );
};



export default IconButton;

