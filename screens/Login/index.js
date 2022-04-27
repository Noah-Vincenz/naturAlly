import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  Image,
  ScrollView,
  ImageBackground,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast, { DURATION } from "react-native-easy-toast";
import InputField from "../../components/InputField";
import IconButton from "../../components/IconButton";
import { styles } from "./style";
import { connect } from "react-redux";
import { changeTheme } from "../../utils/theme/ThemeAction";
import {
  PRIMARY_ORANGE_DARK,
  BLACK,
  WHITE_DARK,
} from "../../resources/styles/colours";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { DarkTheme, LightTheme } from "../../utils/theme/Themes";

const Login = (props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [closePassword, setClosePassword] = useState(true);

  const handleSignIn = () => {
    // if (email === "") {
    //   blanktoast.show("Email can't be empty", 1000);
    //   return false;
    // } else if (password === "") {
    //   blanktoast.show("Password can't be empty", 1000);
    //   return false;
    // } else {
    //   AsyncStorage.getItem("User_data").then((User_data) => {
    //     const userData = JSON.parse(User_data);
    //     console.log("USER_DATA", userData);
    //     if (userData.email === email && userData.password === password) {
    //       blanktoast.show("Login Success", 1000);
    //       fetch("http://10.0.2.2:3001/api/sendemail", {
    //         headers: {
    //           "Content-type": "application/json",
    //         },
    //         method: "POST",
    //         body: JSON.stringify({
    //           email,
    //           password,
    //         }),
    //       })
    //         .then((response) => response.json())
    //         .then((response2) => {
    //           console.log("response2", response2);
    //         });
    //       setTimeout(() => {
    //         props.navigation.navigate("VerificationCode");
    //       }, 2000);
    //     } else {
    //       blanktoast.show("Login Failed!!", 1000);
    //     }
    //   });
    // }
  };

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: props.theme.PRIMARY_BACKGROUND_COLOR },
      ]}
    >
      <ImageBackground
        source={require("../../assets/images/splash_background_two.png")}
        resizeMode="cover"
        style={{ flex: 1 }}
      >
        <ScrollView>
          <View style={styles.LogoImageContainer}>
            {props.theme.mode === "Dark" ? (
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
            <Text
              style={[
                styles.LogoTextOne,
                { color: props.theme.PRIMARY_TEXT_COLOR },
              ]}
            >
              Welcome back!
            </Text>
            <Text
              style={[
                styles.LogoTextTwo,
                { color: props.theme.SECONDARY_TEXT_COLOR },
              ]}
            >
              Please sign in your account
            </Text>
          </View>
          <View style={styles.formContainer}>
            <View style={styles.inputFieldContainer}>
              <InputField
                style={[styles.inputStyle, { color: props.theme.ORANGE }]}
                value={email}
                onChangeText={(val) => setEmail(val)}
                labelText="Email"
                activeIcon={require("../../assets/images/message_active.png")}
                inActiveIcon={require("../../assets/images/message_inactive.png")}
              />
            </View>
            <View style={styles.inputFieldContainer}>
              <InputField
                style={[styles.inputStyle, { color: props.theme.ORANGE }]}
                style={styles.inputStyle}
                value={password}
                onChangeText={(val) => setPassword(val)}
                labelText="Password"
                activeIcon={
                  closePassword
                    ? require("../../assets/images/eye_close_active.png")
                    : require("../../assets/images/eye_active.png")
                }
                inActiveIcon={require("../../assets/images/eye_close_inactive.png")}
                secureTextEntry={closePassword}
                onIconPress={() => setClosePassword(!closePassword)}
              />
            </View>
            <TouchableOpacity style={[styles.fogotPassContainer]}>
              <Text style={styles.forgotPassText}>Forgot Password?</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.IconBtn}>
              <IconButton btnIconPress={() => handleSignIn()} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={styles.BottomLinkContainer}
            onPress={() => props.navigation.navigate("Register")}
          >
            <Text style={styles.BottomLinkText}>
              Don't have an account?{" "}
              <Text style={{ color: PRIMARY_ORANGE_DARK }}>Sign up</Text>
            </Text>
          </TouchableOpacity>

          {/* <View style={{ alignSelf: "center", marginTop: hp("3%") }}>
            {props.theme.isEnabled ? (
              <TouchableOpacity
                style={{ backgroundColor: BLACK, alignSelf: "center" }}
                onPress={() => props.changeThemeNew(DarkTheme)}
              >
                <Text style={{ color: WHITE_DARK }}>light theme</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={{ backgroundColor: WHITE_DARK, alignSelf: "center" }}
                onPress={() => props.changeThemeNew(LightTheme)}
              >
                <Text>dark theme</Text>
              </TouchableOpacity>
            )}
          </View> */}
        </ScrollView>
      </ImageBackground>
      <Toast
        position="center"
        ref={(ref) => {
          blanktoast = ref;
        }}
        style={{ backgroundColor: BLACK }}
      />
    </SafeAreaView>
  );
};

const MapStateToProps = (state) => {
  return {
    theme: state.theme,
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    changeThemeNew: (themeValue) => dispatch(changeTheme(themeValue)),
  };
};

export default connect(MapStateToProps, mapDispatchToProps)(Login);
