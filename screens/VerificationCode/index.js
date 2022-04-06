import React, { useState, useRef } from "react";
import {
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  StyleSheet,
  Image,
  Dimensions,
} from "react-native";
import { styles } from "./style";
const WIDTH = Dimensions.get("window").width;
const HEIGHT = Dimensions.get("window").height;
import SmoothPinCodeInput from "react-native-smooth-pincode-input";
import IconButton from "../../components/IconButton"


const VerificationCode = ({ navigation }) => {
  const [code, setCode] = useState("");

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.LogoImageContainer}>
        <Image
          source={require("../../assets/images/splashLogo.png")}
          style={styles.imageLogo}
        />
      </View>
      <Text style={styles.HeadingText}>Verification Code</Text>
      <View style={styles.paragraphContainer}>
        <Text style={styles.paragraphText}>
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
            fontFamily: "nettoPro",
          }}
          textStyleFocused={{}}
          value={code}
          onTextChange={(codedata) => {
            setCode(codedata);
          }}
        />
      </View>
      <View style={styles.BottomLinkContainer}>
        <Text style={styles.bottomLinkText}>
          Not received a code?{" "}
          <Text
            style={{
              color: "#FF7035",
            }}
          >
            Resend
          </Text>
        </Text>
      </View>
      <TouchableOpacity style={styles.IconBtn}>
          <IconButton />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default VerificationCode;
