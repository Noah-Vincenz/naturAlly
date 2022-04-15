import React, { useState } from "react";
import {
  View,
  Image,
  Dimensions,
  Text,
  ImageBackground,
} from "react-native";
import { styles } from "./style";
import Header from "../Header";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';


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
          source={require("../../assets/images/popup_text_background.png")}
          resizeMode="cover"
          style={{ flex: 1, height: hp('50%'), width: wp('90%'),alignSelf:'center' }}
        >
          <View style={styles.headingTextContainer}>
            <Text style={styles.headingText}>{headText}</Text>
          </View>
          <View style={styles.paragraphContainer}>
            <Text style={styles.paragraphText}>{paragraphText}</Text>
          </View>
        </ImageBackground>
      </View>
      <View style={styles.BottomContainer}>
        <Image
          source={require("../../assets/images/header_logo2.png")}
          style={styles.bottomImageLogo}
        />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    </View>
  );
};

export default PlanetLoadingPopup;
