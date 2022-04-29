import React, { useState } from "react";
import {
  View,
  Image,
  Text,
  TextInput,
  Platform,
  TouchableOpacity,
  StyleSheet
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { FONT_SIZE_EXTRA_SMALL } from "../resources/styles/typography.js";
import { GREY_DARK, PRIMARY_ORANGE_DARK } from "../resources/styles/colours.js";
import { FONT_FAMILY_NETTO_PRO } from "../resources/styles/fontfamily.js";

import { useSelector,useDispatch } from 'react-redux';
import { switchTheme } from '../util/theme/ThemeAction';
import { LightTheme,DarkTheme } from '../util/theme/Themes';


const Inputfield = ({
  style,
  placeholderTextColor,
  placeholder,
  value,
  onChangeText,
  labelText,
  activeIcon,
  inActiveIcon,
  secureTextEntry,
  onIconPress,
  onFocusdata,
  borderColorProp,
}) => {
    const theme = useSelector((state) => state.ThemeReducer.theme)
    const dispatchTheme = useDispatch()
  const [focusInput, setFocusInput] = useState(false);
  const [blurInput, setBlurInput] = useState(true);
  const handleFocus = () => {
    setFocusInput(true);
    setBlurInput(false);
  };
  const handleBlur = () => {
    setFocusInput(false);
    setBlurInput(true);
  };

  const labelTextStyleOne = {
    position: "absolute",
    left: wp("1%"),
    top: value || focusInput ? 0 : 25,
    height: hp("3%"),
    fontSize: FONT_SIZE_EXTRA_SMALL,
    color: theme.TERTIARY_TEXT_COLOR,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  };
  const labelTextStyleTwo = {
    position: "relative",
    left: wp("1%"),
    top: value || focusInput ? 10 : 28,
    height: hp("3%"),
    fontSize: FONT_SIZE_EXTRA_SMALL,
    color: theme.TERTIARY_TEXT_COLOR,
    fontFamily: FONT_FAMILY_NETTO_PRO,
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
            ? borderColorProp
              ? { borderBottomColor: borderColorProp }
              : { borderBottomColor: PRIMARY_ORANGE_DARK }
            : { borderBottomColor: GREY_DARK },
        ]}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
      />
      {focusInput || value ? (
        <TouchableOpacity onPress={onIconPress ? onIconPress : null}>
          <Image source={activeIcon} style={styles.ActiveIcon} />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity>
          <Image source={inActiveIcon} style={styles.ActiveIcon} />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Inputfield;



const styles = StyleSheet.create({
    InputContainer: {},
    ActiveIcon:{
        width:wp('6%'),
        height:wp('6%'),
        position:'absolute',
        top: Platform.OS === 'ios'? -hp('3.1%'):-hp('3.8%'),
        left:wp('82%'),
    }
});