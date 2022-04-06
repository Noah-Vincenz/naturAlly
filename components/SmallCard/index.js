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

const SmallCard = ({ name, designation }) => {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.innerContainer}>
        <View style={styles.logoContainer}>
          <Image
            source={require("../../assets/images/headerLogo.png")}
            style={styles.imgLogo}
          />
        </View>
        <View style={styles.nameContainer}>
          <Text style={styles.textone}>{name}</Text>
          <Text style={styles.textTwo}>{designation}</Text>
        </View>
      </View>
    </View>
  );
};

export default SmallCard;
