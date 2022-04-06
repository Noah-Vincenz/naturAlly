import React, { useState } from "react";
import {
  View,
  Image,
  Dimensions,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { styles } from "./style";
import Header from "../Header";
const WIDTH = Dimensions.get("window").width;
const HEIGHT = Dimensions.get("window").height;
import InputField from "../InputField";

const PlanetLoadingPopup = ({ navText, paragraphText, headText, logoImg }) => {
  const [postCode, setPostCode] = useState("");
  return (
    <View style={styles.Container}>
      <View style={styles.headerContainer}>
        <Header textData={navText} showLogo={false} />
      </View>
      <Image source={logoImg} style={styles.logoImage} />
      <View style={styles.innerContainer}>
        <ImageBackground
          source={require("../../assets/images/popuptextbackground.png")}
          resizeMode="cover"
          style={{ flex: 1, height: 367, width: 334 }}
        >
          <View style={styles.headingTextContainer}>
            <Text style={styles.headingText}>{headText}</Text>
          </View>
          <View style={styles.paragraphContainer}>
            <Text style={styles.paragraphText}>{paragraphText}</Text>
          </View>
        </ImageBackground>
      </View>
      {/* <View style={styles.inputFielsContainer}>
        <InputField
          style={styles.inputStyle}
          placeholderTextColor="#4F4F4F"
          placeholder="Postcode"
          value={postCode}
          onChangeText={(val) => setPostCode(val)}
          activeIcon={require("../../assets/images/postcodeActive.png")}
          inActiveIcon={require("../../assets/images/postcodeInactive.png")}
        />
      </View> */}
      <View style={styles.BottomContainer}>
        <Image
          source={require("../../assets/images/headerLogo2.png")}
          style={styles.bottomImageLogo}
        />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    </View>
  );
};

export default PlanetLoadingPopup;
