import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  StyleSheet,
  Image,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast, { DURATION } from "react-native-easy-toast";
import InputField from "../../components/InputField";
import IconButton from "../../components/IconButton";
import { styles } from "./style";
import SendSMS from 'react-native-sms'

const Login = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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
        if (userData.email === email && userData.password === password) {
          blanktoast.show("Login Success", 1000);
          setTimeout(() => {
            navigation.navigate("VerificationCode");
          }, 2000);
        } else {
          blanktoast.show("Login Failed!!", 1000);
        }
      });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView>
        <View style={styles.LogoImageContainer}>
          <Image
            source={require("../../assets/images/splashLogo.png")}
            style={styles.imageLogo}
          />
          <Text style={styles.LogoTextOne}>Welcome back!</Text>
          <Text style={styles.LogoTextTwo}>Please sign in your account</Text>
        </View>
        <View style={styles.formContainer}>
          <View style={styles.inputFieldContainer}>
            <InputField
              style={styles.inputStyle}
              placeholderTextColor="red"
              value={email}
              onChangeText={(val) => setEmail(val)}
              labelText="Email"
              activeIcon={require("../../assets/images/MessageActive.png")}
              inActiveIcon={require("../../assets/images/MessageInactive.png")}
            />
          </View>
          <View style={styles.inputFieldContainer}>
            <InputField
              style={styles.inputStyle}
              placeholderTextColor="red"
              value={password}
              onChangeText={(val) => setPassword(val)}
              labelText="Password"
              activeIcon={require("../../assets/images/EyeActive.png")}
              inActiveIcon={require("../../assets/images/EyeInactive.png")}
            />
          </View>
          <View style={styles.fogotPassContainer}>
            <Text style={styles.forgotPassText}>Forgot Password?</Text>
          </View>
          <TouchableOpacity style={styles.IconBtn}>
            <IconButton btnIconPress={() => handleSignIn()} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.BottomLinkContainer}
          onPress={() => navigation.navigate("Register")}
        >
          <Text style={styles.BottomLinkText}>
            Don't have an account?{" "}
            <Text style={{ color: "#FF7035" }}>Sign up</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
      <Toast
        position="center"
        ref={(ref) => {
          blanktoast = ref;
        }}
        style={{ backgroundColor: "black" }}
      />
    </SafeAreaView>
  );
};

export default Login;
