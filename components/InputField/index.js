import React, { useState } from "react";
import {
  View,
  Image,
  Text,
  StyleSheet,
  TextInput,
  Dimensions,
  Platform,
  Touchable,
  TouchableOpacity,
} from "react-native";
import { styles } from "./style";
const WIDTH = Dimensions.get("window").width;
const HEIGHT = Dimensions.get("window").height;

const InputField = ({
  style,
  placeholderTextColor,
  placeholder,
  value,
  onChangeText,
  labelText,
  activeIcon,
  inActiveIcon
}) => {
  const [focusInput, setFocusInput] = useState(false);
  const [blurInput, setBlurInput] = useState(true);
  const handleFocus = () => {
    setFocusInput(true);
    setBlurInput(false);
  };
  const handleBlur = () => {
    console.log("ppp");
    setFocusInput(false);
    setBlurInput(true);
  };

  const labelTextStyleOne = {
    position: "absolute",
    left: WIDTH * 0.01,
    top: value || focusInput ? 0 : 25,
    height: 30,
    fontSize: 14,
    color: "#4F4F4F",
    marginBottom: 10,
    fontFamily: "nettoPro",
  };
  const labelTextStyleTwo = {
    position: "relative",
    left: WIDTH * 0.005,
    top: value || focusInput ? 10 : 28,
    height: 30,
    fontSize: 14,
    color: "#4F4F4F",
    fontFamily: "nettoPro",
  };

  return (
    <View style={styles.InputContainer}>
      {labelText ? (
        <>
          <Text
            style={
              Platform.OS === "ios" ? labelTextStyleTwo : labelTextStyleOne
            }
          >
            {labelText}
          </Text>
          <View style={{ marginTop: 6 }}></View>
        </>
      ) : null}
     
      <TextInput
        placeholderTextColor={placeholderTextColor}
        style={[
          style,
          focusInput || value
            ? { borderBottomColor: "#FF7035" }
            : { borderBottomColor: "#4F4F4F" },
        ]}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChangeText={onChangeText}
        placeholder={placeholder}
      />
      <TouchableOpacity>
        {focusInput || value ? (
          <Image source={activeIcon} style={styles.ActiveIcon} />
        ) : (
          <Image source={inActiveIcon} style={styles.ActiveIcon} />
        )}
      </TouchableOpacity>
    </View>
  );
};

export default InputField;
