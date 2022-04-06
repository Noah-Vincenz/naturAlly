import React, { useState } from "react";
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
import InputField from "../../components/InputField";
import IconButton from "../../components/IconButton"
import { styles } from "./style";

const Login = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
              //placeholder="Email"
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
              //placeholder="Password"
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
            <IconButton />
          </TouchableOpacity>
        </View>
        <TouchableOpacity 
            style={styles.BottomLinkContainer}
            onPress={()=>navigation.navigate("Register")}
        >
          <Text style={styles.BottomLinkText}>Don't have an account? <Text style={{color:'#FF7035'}}>Sign up</Text></Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Login;
