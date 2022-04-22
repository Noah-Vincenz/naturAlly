import React, { useState, useRef } from "react";
import {
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  Image,
  ImageBackground
} from "react-native";
import { styles } from "./style";
import SmoothPinCodeInput from "react-native-smooth-pincode-input";
import IconButton from "../../components/IconButton"
import { FONT_FAMILY_NETTO_PRO } from "../../resources/styles/fontFamily";
import { connect } from "react-redux";

const VerificationCode = ({ navigation, theme }) => {
  const [code, setCode] = useState("");
  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.PRIMARY_BACKGROUND_COLOR }]}>
      <ImageBackground
        source={require("../../assets/images/splash_background_two.png")}
        resizeMode="cover"
        style={{ flex: 1 }}
      >
        <View style={styles.LogoImageContainer}>
          {theme.mode === "Dark" ? (
            <Image
              source={require("../../assets/images/splash_logo.png")}
              style={styles.imageLogo}
            />
          ) : (
            <Image
              source={require("../../assets/images/header_logo2.png")}
              style={styles.imageLogo}
            />
          )}
        </View>
        <Text style={[styles.HeadingText, { color: theme.PRIMARY_TEXT_COLOR }]}>Verification Code</Text>
        <View style={styles.paragraphContainer}>
          <Text style={[styles.paragraphText, { color: theme.SECONDARY_TEXT_COLOR }]}>
            We have sent the verification code to your registered email address
          </Text>
        </View>
        <View style={styles.otpinputcontainer}>
          <SmoothPinCodeInput
            cellStyle={{
              borderBottomWidth: 2,
              borderColor: "#4F4F4F",
              marginLeft: 10,
              marginRight: 10,
            }}
            cellStyleFocused={{
              borderColor: "#FF7035",
            }}
            textStyle={{
              fontSize: 30,
              color: "#FF7035",
              fontFamily: FONT_FAMILY_NETTO_PRO,
            }}
            textStyleFocused={{}}
            value={code}
            onTextChange={(codedata) => {
              setCode(codedata);
            }}
          />
        </View>
        <View style={styles.BottomLinkContainer}>
          <Text style={[styles.bottomLinkText, { color: theme.SECONDARY_TEXT_COLOR }]}>
            Not received a code?{" "}
            <Text
              style={{
                color: theme.ORANGE,
              }}
            >
              Resend
            </Text>
          </Text>
        </View>
        <TouchableOpacity style={styles.IconBtn}>
          <IconButton 
            btnIconPress={() => navigation.navigate('ColorSelection')}
          />
        </TouchableOpacity>
      </ImageBackground>
    </SafeAreaView>
  );
};

const MapStateToProps = (state) => {
  return {
    theme: state.theme,
  };
};

export default connect(MapStateToProps)(VerificationCode);
