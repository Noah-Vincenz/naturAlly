import React, { useState } from "react";
import {
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
  ImageBackground,
} from "react-native";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import Inputfield from "../components/Inputfield";
import { getStyles } from "./style";

export function SignIn(props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [closePassword, setClosePassword] = useState(true);
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);

  const handleSignIn = () => {
      if (email === "") {
      blanktoast.show("Email can't be empty", 1000);
      return false;
    } else if (password === "") {
      blanktoast.show("Password can't be empty", 1000);
      return false;
    } else {
      AsyncStorage.getItem("User_data").then((User_data) => {
        const userData = JSON.parse(User_data);
        console.log("USER_DATA", userData);
        if (userData.email === email && userData.password === password) {
         
          blanktoast.show("Login Success", 1000);
        
          axios.get("http://192.168.13.253:3001/api/hello")
          .then(resp=>{
            console.log("resp",resp)
          })
          .catch(error=>{
            console.log("error",error)
          })
        }
         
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
            <Text style={styles.logoTextOne}>
              {t("Login.HeadingTextPrimary")}
            </Text>
            <Text style={styles.logoTextTwo}>
              {t("Login.HeadingTextSecondry")}
            </Text>
          </View>
          <View style={styles.formContainer}>
            <View style={styles.inputFieldContainer}>
              <Inputfield
                style={styles.inputStyle}
                value={email}
                onChangeText={(val) => setEmail(val)}
                labelText={t("Login.EmailPlaceholder")}
                activeIcon={require("resources/img/message-active.png")}
                inActiveIcon={require("resources/img/message-inactive.png")}
              />
            </View>
            <View style={styles.inputFieldContainer}>
              <Inputfield
                style={styles.inputStyle}
                style={styles.inputStyle}
                value={password}
                onChangeText={(val) => setPassword(val)}
                labelText={t("Login.PasswordPlaceholder")}
                activeIcon={
                  closePassword
                    ? require("resources/img/eye-close-active.png")
                    : require("resources/img/eye-active.png")
                }
                inActiveIcon={require("resources/img/eye-close-inactive.png")}
                secureTextEntry={closePassword}
                onIconPress={() => setClosePassword(!closePassword)}
              />
            </View>
            <TouchableOpacity style={styles.fogotPassContainer}>
              <Text style={styles.forgotPassText}>
                {t("Login.ForgotPassword")}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn} onPress={handleSignIn}>
              <Image
                source={require("resources/img/next-btn-icon.png")}
                style={styles.imageIcon}
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={styles.bottomLinkContainer}
            onPress={() => props.navigation.navigate("Sign Up")}
          >
            <Text style={styles.bottomLinkText}>
              {t("Login.BottomLink")}{" "}
              <Text style={{ color: theme.ORANGE }}>
                {t("Login.BottomActiveLink")}
              </Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
}
