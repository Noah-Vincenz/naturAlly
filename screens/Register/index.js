import React, { useState } from "react";
import {
  SafeAreaView,
  Text,
  View,
  Image,
  TouchableOpacity,
  ImageBackground,
  ScrollView
} from "react-native";
import Toast, { DURATION } from "react-native-easy-toast";
import AsyncStorage from "@react-native-async-storage/async-storage";
import InputField from "../../components/InputField";
import IconButton from "../../components/IconButton";
import { styles } from "./style";
import { connect } from "react-redux";
import {
  PRIMARY_ORANGE_DARK,
  BLACK
} from "../../resources/styles/colours";

const Register = ({ navigation,theme }) => {
  const [fname, setFName] = useState("");
  const [lname, setLName] = useState("");
  const [emailAdd, setEmailAdd] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [createPassword, setCreatePassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const [fromMessage, setFromMessage] = useState("+19062545778");
  const [toMessage, setToMessage] = useState("+917222941224");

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
    //     fetch("http://10.0.2.2:3001/api/sendmessages", {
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
    //     });
    //     blanktoast.show("User Signup successfully", 1000);
    //     setTimeout(() => {
    //       navigation.navigate("VerificationCode");
    //     }, 1000);
    //   });
    // }
    navigation.navigate("VerificationCode")
  };

  return (
    <>
      <SafeAreaView style={[styles.safeArea,{backgroundColor:theme.PRIMARY_BACKGROUND_COLOR}]}>
      <ImageBackground
        source={require("../../assets/images/splash_background_two.png")}
        resizeMode="cover"
        style={{ flex: 1 }}
      >
        <ScrollView>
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
        <View style={styles.formContainer}>
          <View style={styles.inputFieldContainer}>
            <InputField
              style={[styles.inputStyle,{color:theme.ORANGE}]}
              value={fname}
              onChangeText={(val) => setFName(val)}
              labelText="First Name"
              activeIcon={require("../../assets/images/user_active.png")}
              inActiveIcon={require("../../assets/images/user_inactive.png")}
            />
          </View>
          <View style={styles.inputFieldContainer}>
            <InputField
              style={[styles.inputStyle,{color:theme.ORANGE}]}
              value={lname}
              onChangeText={(val) => setLName(val)}
              labelText="Last Name"
              activeIcon={require("../../assets/images/user_active.png")}
              inActiveIcon={require("../../assets/images/user_inactive.png")}
            />
          </View>
          <View style={styles.inputFieldContainer}>
            <InputField
              style={[styles.inputStyle,{color:theme.ORANGE}]}
              value={emailAdd}
              onChangeText={(val) => setEmailAdd(val)}
              labelText="Email Address"
              activeIcon={require("../../assets/images/message_active.png")}
              inActiveIcon={require("../../assets/images/message_inactive.png")}
            />
          </View>
          <View style={styles.inputFieldContainer}>
            <InputField
              style={[styles.inputStyle,{color:theme.ORANGE}]}
              value={phoneNo}
              onChangeText={(val) => setPhoneNo(val)}
              labelText="Phone Number"
              activeIcon={require("../../assets/images/phone_active.png")}
              inActiveIcon={require("../../assets/images/phone_inactive.png")}
            />
          </View>
          <View style={styles.inputFieldContainer}>
            <InputField
              style={[styles.inputStyle,{color:theme.ORANGE}]}
              value={createPassword}
              onChangeText={(val) => setCreatePassword(val)}
              labelText="Create Password"
              activeIcon={require("../../assets/images/eye_active.png")}
              inActiveIcon={require("../../assets/images/eye_inactive.png")}
            />
          </View>
          <View style={styles.inputFieldContainer}>
            <InputField
              style={[styles.inputStyle,{color:theme.ORANGE}]}
              value={confirmPass}
              onChangeText={(val) => setConfirmPass(val)}
              labelText="Confirm Password"
              activeIcon={require("../../assets/images/eye_close_active.png")}
              inActiveIcon={require("../../assets/images/eye_close_inactive.png")}
            />
          </View>
          <TouchableOpacity style={styles.IconBtn}>
            <IconButton btnIconPress={() => handleSignUp()} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.BottomLinkContainer}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.BottomLinkText}>
            Already have account?
            <Text style={{ color: PRIMARY_ORANGE_DARK }}>Sign in</Text>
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
    </>
  );
};

const MapStateToProps = (state) => {
  return{
    theme: state.theme,
  }
}

export default connect(MapStateToProps)(Register);
