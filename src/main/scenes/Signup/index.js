import React, { useState } from "react";
import {
  SafeAreaView,
  Text,
  View,
  Image,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
} from "react-native";
import Toast, { DURATION } from "react-native-easy-toast";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import Inputfield from "../components/Inputfield";
import { getStyles } from "./style";
import { BLACK } from "resources/styles/colours";

export function Signup({ navigation }) {
  const [fname, setFName] = useState("");
  const [lname, setLName] = useState("");
  const [emailAdd, setEmailAdd] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [createPassword, setCreatePassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const [fromMessage, setFromMessage] = useState("+19062545778");
  const [toMessage, setToMessage] = useState("+919977161549");

  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);

  const handleSignUp = () => {
    // if (fname === "") {
    //   blanktoast.show("first name can't be empty", 1000);
    //   return false;
    // } else if (lname === "") {
    //   blanktoast.show("last name can't be empty", 1000);
    //   return false;
    // } else if (emailAdd === "") {
    //   blanktoast.show("email can't be empty", 1000);
    //   return false;
    // } else if (phoneNo === "") {
    //   blanktoast.show("phone number can't be empty", 1000);
    //   return false;
    // } else if (createPassword === "") {
    //   blanktoast.show("Password can't be empty", 1000);
    //   return false;
    // } else if (confirmPass === "") {
    //   blanktoast.show("confirm Password can't be empty", 1000);
    //   return false;
    // } else if (createPassword !== confirmPass) {
    //   blanktoast.show("password can't match with confirm password", 1000);
    //   return false;
    // } else {
    //   const Userdata = {
    //     first_name: fname,
    //     last_name: lname,
    //     email: emailAdd,
    //     phoneNo: phoneNo,
    //     password: createPassword,
    //   };
    //   AsyncStorage.setItem("User_data", JSON.stringify(Userdata), (err) => {
    //     if (err) {
    //       console.log(err);
    //     }
    //     fetch("http://192.168.13.253:3001/api/sendemail", {
    //       headers: {
    //         "Content-type": "application/json",
    //       },
    //       method: "POST",
    //       body: JSON.stringify({
    //         fromMessage,
    //         toMessage,
    //       }),
    //     })
    //     .then((response) => response.json())
    //     .then((response2) => {
    //       console.log("response2", response2);
    //       if(response2.data){
    //         blanktoast.show("User Signup successfully", 1000);
    //         setTimeout(() => {
    //           navigation.navigate("VerificationCode");
    //         }, 1000);
    //       }
    //     });
    //   });
    // }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ImageBackground
        source={require("resources/img/login-background.png")}
        resizeMode="cover"
        style={{ flex: 1 }}
      >
        <ScrollView>
          <View style={styles.logoImageContainer}>
            {theme.mode === "Dark" ? (
              <Image
                source={require("resources/img/naturAlly-logo-dark.png")}
                style={styles.imageLogo}
              />
            ) : (
              <Image
                source={require("resources/img/naturAlly-logo-light.png")}
                style={styles.imageLogo}
              />
            )}
          </View>
          <View style={styles.formContainer}>
            <View style={styles.inputFieldContainer}>
              <Inputfield
                style={styles.inputStyle}
                value={fname}
                onChangeText={(val) => setFName(val)}
                labelText={t("Register.FirstnamePlaceholder")}
                activeIcon={require("resources/img/user-active.png")}
                inActiveIcon={require("resources/img/user-inactive.png")}
                autoCapitalize="none"
              />
            </View>
            <View style={styles.inputFieldContainer}>
              <Inputfield
                style={styles.inputStyle}
                value={lname}
                onChangeText={(val) => setLName(val)}
                labelText={t("Register.LastnamePlaceholder")}
                activeIcon={require("resources/img/user-active.png")}
                inActiveIcon={require("resources/img/user-inactive.png")}
                autoCapitalize="none"
              />
            </View>
            <View style={styles.inputFieldContainer}>
              <Inputfield
                style={styles.inputStyle}
                value={emailAdd}
                onChangeText={(val) => setEmailAdd(val)}
                labelText={t("Register.EmailPlaceholder")}
                activeIcon={require("resources/img/message-active.png")}
                inActiveIcon={require("resources/img/message-inactive.png")}
                autoCapitalize="none"
              />
            </View>
            <View style={styles.inputFieldContainer}>
              <Inputfield
                style={styles.inputStyle}
                value={phoneNo}
                onChangeText={(val) => setPhoneNo(val)}
                labelText={t("Register.PhonePlaceholder")}
                activeIcon={require("resources/img/phone-active.png")}
                inActiveIcon={require("resources/img/phone-inactive.png")}
                autoCapitalize="none"
              />
            </View>
            <View style={styles.inputFieldContainer}>
              <Inputfield
                style={styles.inputStyle}
                value={createPassword}
                onChangeText={(val) => setCreatePassword(val)}
                labelText={t("Register.CreatePasswordPlaceholder")}
                activeIcon={require("resources/img/eye-active.png")}
                inActiveIcon={require("resources/img/eye-inactive.png")}
                autoCapitalize="none"
              />
            </View>
            <View style={styles.inputFieldContainer}>
              <Inputfield
                style={styles.inputStyle}
                value={confirmPass}
                onChangeText={(val) => setConfirmPass(val)}
                labelText={t("Register.ConfirmPasswordPlaceholder")}
                activeIcon={require("resources/img/eye-close-active.png")}
                inActiveIcon={require("resources/img/eye-close-inactive.png")}
                autoCapitalize="none"
              />
            </View>
            <TouchableOpacity style={styles.iconBtn} onPress={handleSignUp}>
              <Image
                source={require("resources/img/next-btn-icon.png")}
                style={styles.imageIcon}
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={styles.bottomLinkContainer}
            onPress={() => navigation.navigate("Sign In")}
          >
            <Text style={styles.bottomLinkText}>
              {t("Register.BottomLink")}
              <Text style={{ color: theme.ORANGE }}>
                {t("Register.BottomActiveLink")}
              </Text>
            </Text>
          </TouchableOpacity>
          <Toast
            position="center"
            ref={(ref) => {
              blanktoast = ref;
            }}
            style={{ backgroundColor: BLACK }}
          />
        </ScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
}
