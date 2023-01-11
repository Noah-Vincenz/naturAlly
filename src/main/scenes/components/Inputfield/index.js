import React, {useEffect, useState} from 'react';
import {
  View,
  Image,
  Text,
  TextInput,
  Platform,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {FONT_SIZE_EXTRA_SMALL} from 'resources/styles/typography.js';
import {FONT_FAMILY_NETTO_PRO} from 'resources/styles/fontfamily.js';

import {useSelector, useDispatch} from 'react-redux';
import {styles} from './style';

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
  autoCapitalize,
  imageStyle,
  isPhoneInput,
  isFocused,
  isValueLengthFour,
  pointerEvents,
  keyboardType,
  testID = 'testID',
}) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const themeColor = useSelector(state => state.ThemeReducer.color); //
  const dispatchTheme = useDispatch();
  const [isThisPhoneInput, setIsThisPhoneInput] = useState(false);
  const [focusInput, setFocusInput] = useState(false);
  const [blurInput, setBlurInput] = useState(true);
  const handleFocus = () => {
    setFocusInput(true);
    setBlurInput(false);
    if (isPhoneInput && isFocused) {
      return isFocused(true);
    }
  };
  const handleBlur = () => {
    setFocusInput(false);
    setBlurInput(true);
    if (isFocused) {
      return isFocused(false);
    }
  };

  useEffect(() => {
    if (isPhoneInput) {
      setIsThisPhoneInput(true);
    }
  }, [isPhoneInput]);

  const valueLengthFour = isValueLengthFour ? wp('-12.1%') : wp('-10.9%');
  const labelTextStyleOne = {
    position: 'absolute',
    left:
      (isThisPhoneInput && focusInput) || (value && isThisPhoneInput)
        ? wp('-11.8%')
        : wp('0.75%'),
    top: value || focusInput ? 0 : 25,
    height: hp('3%'),
    fontSize: FONT_SIZE_EXTRA_SMALL,
    color: theme.TERTIARY_TEXT_COLOR,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  };
  const labelTextStyleTwo = {
    position: 'relative',
    left:
      (isThisPhoneInput && focusInput) || (value && isThisPhoneInput)
        ? valueLengthFour
        : wp('1%'),
    top: value || focusInput ? 10 : 28,
    height: hp('3%'),
    fontSize: FONT_SIZE_EXTRA_SMALL,
    color: theme.TERTIARY_TEXT_COLOR,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  };

  return (
    <View style={styles.inputContainer} testID={'InputFieldComponent'}>
      {labelText ? (
        <>
          <Text
            style={
              Platform.OS === 'ios' ? labelTextStyleTwo : labelTextStyleOne
            }>
            {labelText}
          </Text>
          <View style={{marginTop: 6}}></View>
        </>
      ) : null}
      <TextInput
        pointerEvents={pointerEvents ? pointerEvents : undefined}
        testID={testID}
        placeholderTextColor={placeholderTextColor}
        style={[
          style,
          focusInput || value
            ? borderColorProp
              ? {borderBottomColor: borderColorProp}
              : {borderBottomColor: themeColor}
            : {borderBottomColor: theme.TERTIARY_TEXT_COLOR},
        ]}
        value={value}
        onFocus={handleFocus}
        onBlur={handleBlur}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        autoCapitalize={autoCapitalize}
        keyboardType={keyboardType ? keyboardType : undefined}
      />
      {focusInput || value ? (
        <TouchableOpacity onPress={onIconPress ? onIconPress : null}>
          <Image
            source={activeIcon}
            style={[
              styles.icon,
              imageStyle == undefined ? styles.iconDistance : imageStyle,
            ]}
          />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity>
          <Image
            source={inActiveIcon}
            style={[
              styles.icon,
              imageStyle == undefined ? styles.iconDistance : imageStyle,
            ]}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Inputfield;
