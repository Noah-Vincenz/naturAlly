import React, { useState } from "react";
import {
  SafeAreaView,
  Text,
  View,
  Image,
  TouchableOpacity,
} from "react-native";
import Toast, { DURATION } from "react-native-easy-toast";
import AsyncStorage from "@react-native-async-storage/async-storage";
import InputField from "../../components/InputField";
import IconButton from "../../components/IconButton";
import { styles } from "./style";

const Register = ({ navigation }) => {
  const [fname, setFName] = useState("");
  const [lname, setLName] = useState("");
  const [emailAdd, setEmailAdd] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [createPassword, setCreatePassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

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
      blanktoast.show("password can't match with confirm password", 1000);
      return false;
    } else {
      const Userdata = {
        first_name:fname,
        last_name:lname,
        email:emailAdd,
        phoneNo:phoneNo,
        password:createPassword
      }
      AsyncStorage.setItem("User_data",JSON.stringify(Userdata),(err)=>{
        if(err){
          console.log(err);
        }
        blanktoast.show("User Signup successfully", 1000);
        setTimeout(()=>{
          navigation.navigate("VerificationCode");
        },1000)
      });
    }
  };

  return (
    <>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.LogoImageContainer}>
          <Image
            source={require("../../assets/images/splashLogo.png")}
            style={styles.imageLogo}
          />
        </View>
        <View style={styles.formContainer}>
          <View style={styles.inputFieldContainer}>
            <InputField
              style={styles.inputStyle}
              placeholderTextColor="red"
              value={fname}
              onChangeText={(val) => setFName(val)}
              labelText="First Name"
              activeIcon={require("../../assets/images/UserActive.png")}
              inActiveIcon={require("../../assets/images/UserInactive.png")}
            />
          </View>
          <View style={styles.inputFieldContainer}>
            <InputField
              style={styles.inputStyle}
              placeholderTextColor="red"
              value={lname}
              onChangeText={(val) => setLName(val)}
              labelText="Last Name"
              activeIcon={require("../../assets/images/UserActive.png")}
              inActiveIcon={require("../../assets/images/UserInactive.png")}
            />
          </View>
          <View style={styles.inputFieldContainer}>
            <InputField
              style={styles.inputStyle}
              placeholderTextColor="red"
              value={emailAdd}
              onChangeText={(val) => setEmailAdd(val)}
              labelText="Email Address"
              activeIcon={require("../../assets/images/MessageActive.png")}
              inActiveIcon={require("../../assets/images/MessageInactive.png")}
            />
          </View>
          <View style={styles.inputFieldContainer}>
            <InputField
              style={styles.inputStyle}
              placeholderTextColor="red"
              value={phoneNo}
              onChangeText={(val) => setPhoneNo(val)}
              labelText="Phone Number"
              activeIcon={require("../../assets/images/PhoneActive.png")}
              inActiveIcon={require("../../assets/images/PhoneInactive.png")}
            />
          </View>
          <View style={styles.inputFieldContainer}>
            <InputField
              style={styles.inputStyle}
              placeholderTextColor="red"
              value={createPassword}
              onChangeText={(val) => setCreatePassword(val)}
              labelText="Create Password"
              activeIcon={require("../../assets/images/EyeActive.png")}
              inActiveIcon={require("../../assets/images/EyeInactive.png")}
            />
          </View>
          <View style={styles.inputFieldContainer}>
            <InputField
              style={styles.inputStyle}
              placeholderTextColor="red"
              value={confirmPass}
              onChangeText={(val) => setConfirmPass(val)}
              labelText="Confirm Password"
              activeIcon={require("../../assets/images/EyecloseActive.png")}
              inActiveIcon={require("../../assets/images/EyecloseInactive.png")}
            />
          </View>
          <TouchableOpacity style={styles.IconBtn}>
            <IconButton 
               btnIconPress={() => handleSignUp()} 
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.BottomLinkContainer}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.BottomLinkText}>
            Already have account?
            <Text style={{ color: "#FF7035" }}>Sign in</Text>
          </Text>
        </TouchableOpacity>
        <Toast
          position="center"
          ref={(ref) => {
            blanktoast = ref;
          }}
          style={{ backgroundColor: "black" }}
        />
      </SafeAreaView>
    </>
  );
};

export default Register;
