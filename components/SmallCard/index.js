import React, { useState } from "react";
import {
  View,
  Image,
  Text
} from "react-native";
import { styles } from "./style";


const SmallCard = ({ name, designation }) => {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.innerContainer}>
        <View style={styles.logoContainer}>
          <Image
            source={require("../../assets/images/header_logo.png")}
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
