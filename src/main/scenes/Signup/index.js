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
  const [closePassword1, setClosePassword1] = useState(true);
  const [closePassword2, setClosePassword2] = useState(true);


  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);

  const handleSignUp = () => {
    if (fname === "") {
      blanktoast.show("first name can't be empty", 1000);
      return false;
    } else if (lname === "") {
      blanktoast.show("last name can't be empty", 1000);
      return false;
    } else if (emailAdd === "") {
      blanktoast.show("email can't be empty", 1000);
      return false;
    } else if (phoneNo === "") {
      blanktoast.show("phone number can't be empty", 1000);
      return false;
    } else if (createPassword === "") {
      blanktoast.show("Password can't be empty", 1000);
      return false;
    } else if (confirmPass === "") {
      blanktoast.show("confirm Password can't be empty", 1000);
      return false;
    } else if (createPassword !== confirmPass) {
      blanktoast.show("password must match with confirm password", 1000);
      return false;
    } else {
      const Userdata = {
        first_name: fname,
        last_name: lname,
        email: emailAdd,
        phoneNo: phoneNo,
        password: createPassword,
      };
      AsyncStorage.setItem("User_data", JSON.stringify(Userdata), (err) => {
        if (err) {
          console.log(err);
        }
        fetch("http://18.192.197.167:3001/api/send-email", {
          headers: {
            "Content-type": "application/json",
          },
          method: "POST",
          body: JSON.stringify({
            toEmail:Userdata.email
          }),
        })
        .then((response) => response.json())
        .then((response2) => {
          var msgstr = response2.msg.split(" ")
          if(response2.data){
            blanktoast.show("User Signup successfully", 1000);
            setTimeout(() => {
              navigation.navigate("Verification Code",{
                otp:msgstr[5],
                toEmail:Userdata.email
              });
            }, 1000);
          }
        });
      });
    }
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
                activeIcon={
                  closePassword1
                    ? require("resources/img/eye-close-active.png")
                    : require("resources/img/eye-active.png")
                }
                inActiveIcon={require("resources/img/eye-close-inactive.png")}
                secureTextEntry={closePassword1}
                onIconPress={() => setClosePassword1(!closePassword1)}
                autoCapitalize="none"
              />
            </View>
            <View style={styles.inputFieldContainer}>
              <Inputfield
                style={styles.inputStyle}
                value={confirmPass}
                onChangeText={(val) => setConfirmPass(val)}
                labelText={t("Register.ConfirmPasswordPlaceholder")}
                activeIcon={
                  closePassword2
                    ? require("resources/img/eye-close-active.png")
                    : require("resources/img/eye-active.png")
                }
                inActiveIcon={require("resources/img/eye-close-inactive.png")}
                secureTextEntry={closePassword2}
                onIconPress={() => setClosePassword2(!closePassword2)}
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
              {t("Register.BottomLink")}{" "}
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
