import React, { useState } from "react";
import {
  SafeAreaView,
  Text,
  View,
  Image,
  TouchableOpacity
} from "react-native";
import InputField from "../../components/InputField";
import IconButton from "../../components/IconButton"
import { styles } from "./style";

const Register = ({ navigation }) => {
  const [fname, setFName] = useState("");
  const [lname, setLName] = useState("");
  const [emailAdd, setEmailAdd] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [createPassword, setCreatePassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  return (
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
            //placeholder="First Name"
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
            //placeholder="Last Name"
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
            //placeholder="Email Address"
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
            //placeholder="Phone Number"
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
            //placeholder="Create Password"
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
            //placeholder="Confirm Password"
            value={confirmPass}
            onChangeText={(val) => setConfirmPass(val)}
            labelText="Confirm Password"
            activeIcon={require("../../assets/images/EyecloseActive.png")}
            inActiveIcon={require("../../assets/images/EyecloseInactive.png")}
          />
        </View>
        <TouchableOpacity style={styles.IconBtn}>
            <IconButton />
        </TouchableOpacity>
      </View>
      <TouchableOpacity 
            style={styles.BottomLinkContainer}
            onPress={()=>navigation.navigate("Login")}
        >
          <Text style={styles.BottomLinkText}>Already have account?<Text style={{color:'#FF7035'}}>Sign in</Text></Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Register;
