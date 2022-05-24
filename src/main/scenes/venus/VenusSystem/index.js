import React, { useState } from "react";
import {
  View,
  Image,
  Text,
  ImageBackground,
} from "react-native";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./style";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';


const VenusSystem = () => {
  const [postCode, setPostCode] = useState("");
  return (
    <View style={styles.Container}>
      <Image source={require("../../../resources/img/header-logo-yellow.png")} style={styles.logoImage} />
      <View style={styles.innerContainer}>
        <ImageBackground
          source={require("../../../assets/images/popup_text_background.png")}
          resizeMode="cover"
          style={{ flex: 1, height: hp('50%'), width: wp('90%'),alignSelf:'center' }}
        >
          <View style={styles.headingTextContainer}>
            <Text style={styles.headingText}>VENUS</Text>
          </View>
          <View style={styles.paragraphContainer}>
            <Text style={styles.paragraphText}>
            Here you can find out what your risk{'\n'}
            tolerance is. 
            This allows you to better select your plants.
            You will also live more comfortably because you will worry less about your money.
            Do it alone in any case, because if you have someone with you, you can often be influenced.
            The important thing is that you feel comfortable.
            </Text>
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

export default VenusSystem;
