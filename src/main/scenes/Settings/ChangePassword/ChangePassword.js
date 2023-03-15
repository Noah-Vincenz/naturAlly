
import React, { useState, useRef, useEffect } from 'react';
import {
    SafeAreaView,
    Text,
    View,
    Image,
    TouchableOpacity,
    ImageBackground,
    ScrollView,
    Platform,
    Button,
    StyleSheet,

    TextInput
} from 'react-native';
import CountryPicker, { DARK_THEME } from 'react-native-country-picker-modal';
import { getStyles } from './style';
import {Icon} from "react-native-elements";
import Inputfield from '../../components/Inputfield';
import { getAsyncStorage, setAsyncStorage } from '../../../util/StorageHelper';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
    FONT_SIZE_STANDARD,
    FONT_SIZE_STANDARD_LARGE,
    FONT_SIZE_LARGE,
    FONT_SIZE_LOGO,
    FONT_SIZE_SMALL,
    FONT_WEIGHT_REGULAR,
    FONT_FAMILY_NETTO_PRO,
    FONT_SIZE_EXTRA_SMALL,
    FONT_SIZE_SMALL_15,
} from 'resources/styles/typography';
import { useTranslation } from 'react-i18next';
import Toast from 'react-native-toast-message';
import { useDispatch, useSelector } from 'react-redux';
import { restoreUsertoken, resetPassword } from '../../../state/auth/action-creator';

export default function ChangePassword({ navigation }) {
    const [confirmPassword, setConfirmPassword] = useState('');
    const [closePassword, setClosePassword] = useState(true);
    const [closePassword1, setClosePassword1] = useState(true);
    const [createPassword, setCreatePassword] = useState('');
    const [password, setPassword] = useState('');
    const [closePassword2, setClosePassword2] = useState(false);
    const [confirmPass, setConfirmPass] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordValid, setIsPasswordValid] = useState(false);

    const { t } = useTranslation();
    const theme = useSelector(state => state.ThemeReducer.theme);
    const themeColor = useSelector(state => state.ThemeReducer.color);

    const styles = getStyles(theme, themeColor, newWidth);
    const [newWidth, setNewWidth] = useState(false);
    const lowercaseLetterRegex = new RegExp('[a-z]+');
    const uppercaseLetterRegex = new RegExp('[A-Z]+');
    const digitRegex = new RegExp('[0-9]+');
    const specialCharRegex = new RegExp('[!,@,#,%,&,-,_]+');
    // const [userData, setUserData] = useState();
    const dispatch = useDispatch();

    const userActiveIcon =
        themeColor === theme.GREEN_MERCURY
            ? require('resources/img/user-active-green.png')
            : themeColor === theme.YELLOW_VENUS
                ? require('resources/img/user-active-yellow.png')
                : themeColor === theme.BLUE_EARTH
                    ? require('resources/img/user-active-blue.png')
                    : themeColor === theme.RED_MARS
                        ? require('resources/img/user-active-pink.png')
                        : require('resources/img/user-active.png');

    const messageActiveIcon =
        themeColor === theme.GREEN_MERCURY
            ? require('resources/img/message-active-green.png')
            : themeColor === theme.YELLOW_VENUS
                ? require('resources/img/message-active-yellow.png')
                : themeColor === theme.BLUE_EARTH
                    ? require('resources/img/message-active-blue.png')
                    : themeColor === theme.RED_MARS
                        ? require('resources/img/message-active-pink.png')
                        : require('resources/img/message-active.png');

    const phoneActiveIcon =
        themeColor === theme.GREEN_MERCURY
            ? require('resources/img/phone-active-green.png')
            : themeColor === theme.YELLOW_VENUS
                ? require('resources/img/phone-active-yellow.png')
                : themeColor === theme.BLUE_EARTH
                    ? require('resources/img/phone-active-blue.png')
                    : themeColor === theme.RED_MARS
                        ? require('resources/img/phone-active-pink.png')
                        : require('resources/img/phone-active.png');

    const eyeActiveIcon =
        themeColor === theme.GREEN_MERCURY
            ? require('resources/img/eye-active-green.png')
            : themeColor === theme.YELLOW_VENUS
                ? require('resources/img/eye-active-yellow.png')
                : themeColor === theme.BLUE_EARTH
                    ? require('resources/img/eye-active-blue.png')
                    : themeColor === theme.RED_MARS
                        ? require('resources/img/eye-active-pink.png')
                        : require('resources/img/eye-active.png');

    const eyeInActiveIcon =
        themeColor === theme.GREEN_MERCURY
            ? require('resources/img/eye-close-active-green.png')
            : themeColor === theme.YELLOW_VENUS
                ? require('resources/img/eye-close-active-yellow.png')
                : themeColor === theme.BLUE_EARTH
                    ? require('resources/img/eye-close-active-blue.png')
                    : themeColor === theme.RED_MARS
                        ? require('resources/img/eye-close-active-pink.png')
                        : require('resources/img/eye-close-active.png');

    const countryPickerTheme = {
        ...DARK_THEME,
        onBackgroundTextColor: themeColor,
        fontSize: FONT_SIZE_EXTRA_SMALL,
        fontFamily: FONT_FAMILY_NETTO_PRO,
    };

    const isValidPassword = password => {
        console.debug('Validating password strength');
        console.debug(`password.length > 7: ${password.length > 7}`);
        console.debug(
            `lowercaseLetterRegex.test(password): ${lowercaseLetterRegex.test(
                password,
            )}`,
        );
        console.debug(
            `uppercaseLetterRegex.test(password): ${uppercaseLetterRegex.test(
                password,
            )}`,
        );
        console.debug(`digitRegex.test(password): ${digitRegex.test(password)}`);
        console.debug(
            `specialCharRegex.test(password): ${specialCharRegex.test(password)}`,
        );
        return (
            password.length > 7 &&
            lowercaseLetterRegex.test(password) &&
            uppercaseLetterRegex.test(password) &&
            digitRegex.test(password) &&
            specialCharRegex.test(password)
        );
    };

    // useEffect(() => {
    //     getAsyncStorage("User_data").then((user) => {
    //         console.log("user()(((((((++", user);
    //         setUserData(user);
    //         if (user && user.isBiometrySet && user.isBiometrySet === "Yes") {
    //             setFaceIdEnabled(true);
    //         }
    //     });
    //     getAsyncStorage("themeMode").then((theme) => {
    //         if (theme == "Light") {
    //             setThemeEnabled(false);
    //         } else {
    //             setThemeEnabled(true);
    //         }
    //     });
    // }, []);

    const handleSignUp = () => {
        if (password === '') {
            Toast.show({
                type: 'customToast',
                text1: "New Password can't be empty",
            });
            return false;
        } else if (confirmPassword === '') {
            Toast.show({
                type: 'customToast',
                text1: "Confirm Password can't be empty",
            });
            return false;
        } else if (password !== confirmPassword) {
            Toast.show({
                type: 'customToast',
                text1: 'New Password and Confirm Password should be same',
            });
            return false;
        } else {

            AsyncStorage.getItem('User_data').then(User_data => {
                if (User_data) {
                    const userData = JSON.parse(User_data);
                    const setData = {
                        ...userData,
                        password: password,
                    };


                    setAsyncStorage('User_data', setData).then(data => {
                        dispatch(resetPassword(setData));

                        // // setTimeout(() => {
                        // navigation.navigate('Sign In');
                        // // }, 200);
                        navigation.goBack()


                    });
                } else {
                    Toast.show({
                        type: 'customToast',
                        text1: 'No account found',
                    });
                }
            });
        }
    };


    return (
        <View testID="@ChangePasswordScreen">
            <View style={styles.editprofile}>
                {/* <Button style={styles.editbutton} title="djkn" onPress={() => navigation.goBack()} > </Button> */}

            <TouchableOpacity
               style={styles.button}
               onPress={() => navigation.goBack()}
            >
              <Icon
                 name="keyboard-arrow-left"
                 color={theme.PRIMARY_BUTTON_COLOR}
                 size={30}
               />
            </TouchableOpacity>
                <Text style={styles.edittext}>Change password</Text>
            </View>

         

            <ScrollView>
                <View style={styles.logoImageContainer}>
                    {theme.mode === 'Dark' ? (
                        <Image
                            source={require('resources/img/naturAlly-logo-dark.png')}
                            style={styles.imageLogo}
                        />
                    ) : (
                        <Image
                            source={require('resources/img/naturAlly-logo-light.png')}
                            style={styles.imageLogo}
                        />
                    )}
                </View>

                <View style={styles.formContainer}>

                    {/* <View style={styles.inputFieldContainer}>
                        <Inputfield
                            testID="@password"
                            style={styles.inputStyle}
                            value={userData && userData.password ? userData.password : ''}
                            onChangeText={val => {
                                setCreatePassword(val);
                                let validPass = isValidPassword(val);
                                if (validPass) {
                                    setIsPasswordValid(true);
                                } else {
                                    setIsPasswordValid(false);
                                }
                            }}
                            labelText={t('Register.CurrentPasswordPlaceholder')}
                            activeIcon={closePassword1 ? eyeInActiveIcon : eyeActiveIcon}
                            inActiveIcon={require('resources/img/eye-open-inactive.png')}
                            secureTextEntry={closePassword1}
                            onIconPress={() => setClosePassword1(!closePassword1)}
                            autoCapitalize="none"
                        />
                    </View> */}

                    {/* <View style={styles.inputFieldContainer}>
                        <Inputfield
                            testID="@password"
                            style={styles.inputStyle}
                            value={createPassword}
                            onChangeText={val => {
                                setCreatePassword(val);
                                let validPass = isValidPassword(val);
                                if (validPass) {
                                    setIsPasswordValid(true);
                                } else {
                                    setIsPasswordValid(false);
                                }
                            }}
                            labelText={t('Register.CreateNewPasswordPlaceholder')}
                            activeIcon={closePassword1 ? eyeInActiveIcon : eyeActiveIcon}
                            inActiveIcon={require('resources/img/eye-open-inactive.png')}
                            secureTextEntry={closePassword1}
                            onIconPress={() => setClosePassword1(!closePassword1)}
                            autoCapitalize="none"
                        />
                    </View>
                    <View style={styles.inputFieldContainer}>
                        <Inputfield
                            style={styles.inputStyle}
                            value={confirmPass}
                            onChangeText={val => setConfirmPass(val)}
                            labelText={t('Register.ConfirmNewPasswordPlaceholder')}
                            activeIcon={closePassword2 ? eyeInActiveIcon : eyeActiveIcon}
                            inActiveIcon={require('resources/img/eye-open-inactive.png')}
                            secureTextEntry={closePassword2}
                            onIconPress={() => setClosePassword2(!closePassword2)}
                            autoCapitalize="none"
                        />
                    </View> */}

                    <View style={styles.inputFieldContainer}>
                        <Inputfield
                        testID="@password"
                            style={styles.inputStyle}
                            value={password}
                            onChangeText={val => setPassword(val)}
                            labelText={t('ForgotPassword.NewPassword')}
                            activeIcon={closePassword ? eyeInActiveIcon : eyeActiveIcon}
                            inActiveIcon={require('resources/img/eye-close-inactive.png')}
                            secureTextEntry={closePassword}
                            onIconPress={() => setClosePassword(!closePassword)}
                            autoCapitalize="none"
                        />
                    </View>
                    <View style={styles.inputFieldContainer}>
                        <Inputfield
                            style={styles.inputStyle}
                            value={confirmPassword}
                            onChangeText={val => setConfirmPassword(val)}
                            labelText={t('ForgotPassword.ConfirmPassword')}
                            activeIcon={closePassword1 ? eyeInActiveIcon : eyeActiveIcon}
                            inActiveIcon={require('resources/img/eye-close-inactive.png')}
                            secureTextEntry={closePassword1}
                            onIconPress={() => setClosePassword1(!closePassword1)}
                            autoCapitalize="none"
                        />
                    </View>

                </View>
            </ScrollView>

            <TouchableOpacity style={styles.iconBtn} onPress={handleSignUp}>
                {themeColor === theme.PRIMARY_GREEN ||
                    themeColor === theme.GREEN_MERCURY ? (
                    <Image
                        source={require('resources/img/next-btn-green-icon.png')}
                        style={styles.imageIcon}
                    />
                ) : themeColor === theme.PRIMARY_YELLOW ? (
                    <Image
                        source={require('resources/img/next-btn-yellow-icon.png')}
                        style={styles.imageIcon}
                    />
                ) : themeColor === theme.PRIMARY_BLUE ? (
                    <Image
                        source={require('resources/img/next-btn-blue-icon.png')}
                        style={styles.imageIcon}
                    />
                ) : themeColor === theme.PRIMARY_RED ? (
                    <Image
                        source={require('resources/img/next-btn-pink-icon.png')}
                        style={styles.imageIcon}
                    />
                ) : (
                    <Image
                        source={require('resources/img/next-btn-icon.png')}
                        style={styles.imageIcon}
                    />
                )}
            </TouchableOpacity>


        </View>


    )
}

// const styles = StyleSheet.create({

//     editprofile: {
//         flexDirection: 'row',
//         // justifyContent:'space-between',

//         marginTop: 20
//     },
//     editbutton: {

//     },
//     formContainer: {
//         margin: 10
//     },
//     edittext: {
//         color: "white",
//         textAlign: 'center',
//         alignContent: 'center',
//         alignItems: 'center',
//         position: 'relative',
//         left: 90,
//         paddingTop: 10

//     },
//     input: {
//         color: 'grey',
//         borderBottomColor: 'orange',
//         borderBottomWidth: 1.5,
//         padding: 10,
//         fontSize: 17

//     }

// })