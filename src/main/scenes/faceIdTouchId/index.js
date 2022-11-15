import React, { useState, useEffect } from "react";
import {
    Text,
    View,
    //   SafeAreaView,
    TouchableOpacity,
    ScrollView,
    Image,
    ImageBackground,
    Platform,
} from "react-native";
// import { PRIMARY_ORANGE_DARK, BLACK } from "resources/styles/colours";
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from "react-redux";
import { getStyles } from "./style";
// import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { setAsyncStorage } from "../../util/StorageHelper";
import { restoreUsertoken } from "../../state/auth/action-creator";
import ReactNativeBiometrics, { BiometryTypes } from 'react-native-biometrics'
import TouchID from "react-native-touch-id";
import RadioGroup from 'react-native-radio-buttons-group'
import LinearGradient from "react-native-linear-gradient";
import { getAsyncStorage } from "../../util/StorageHelper";

export function FaceIdTouchId({ navigation }) {

    const theme = useSelector((state) => state.ThemeReducer.theme);
    const biometric = useSelector((state) => state.authReducer.biometricType);
    const themeColor = useSelector((state) => state.authReducer.color);
    const dispatch = useDispatch();

    const { t } = useTranslation();
    const styles = getStyles(theme, themeColor);

    const rnBiometrics = new ReactNativeBiometrics({ allowDeviceCredentials: true })

    const radioButtonsData = [{
        id: '1', // acts as primary key, should be unique and non-empty string
        label: (
            <Text style={{ color: theme.PRIMARY_TEXT_COLOR }}>Yes</Text>
        ),
        color: theme.PRIMARY_TEXT_COLOR,
        value: 'Yes',
        "selected": true,
        containerStyle: { marginVertical: '5%', alignItems: 'flex-start' },
        borderColor: theme.PRIMARY_TEXT_COLOR,
    },
    {
        id: '2',
        label: (
            <Text style={{ color: theme.PRIMARY_TEXT_COLOR }}>No</Text>
        ),
        color: theme.PRIMARY_TEXT_COLOR,
        value: 'No',
        borderColor: theme.PRIMARY_TEXT_COLOR
    }]

    const optionalConfigObject = {
        title: 'Authentication', // Android
        imageColor: '#c4c4c4', // Android
        imageErrorColor: '#ff0000', // Android
        sensorDescription: '', // Android
        sensorErrorDescription: 'Failed', // Android
        cancelText: 'Cancel', // Android
        fallbackLabel: 'Show Passcode', // iOS (if empty, then label is hidden)
        unifiedErrors: true, // use unified error messages (default false)
        passcodeFallback: true, // iOS - allows the device to fall back to using the passcode, if faceid/touch is not available. this does not mean that if touchid/faceid fails the first few times it will revert to passcode, rather that if the former are not enrolled, then it will use the passcode.
    };
    const [radioButtons, setRadioButtons] = useState(radioButtonsData)
    const [isBiometrySet, setIsBiometrySet] = useState(false)
    const [userOption, setUserOption] = useState('Yes')

    const navigationFunc = () => {
        getAsyncStorage('User_data')
            .then((userTokenFromStorage) => {
                userTokenFromStorage.isBiometricAgreed = userOption
                console.log('/////', userTokenFromStorage);
                if (userTokenFromStorage != null && userTokenFromStorage != undefined) {
                    dispatch(restoreUsertoken(userTokenFromStorage));
                    if (userOption === "Yes") {
                        navigation.navigate('Color Selection', { isBiometrySet: userOption, biometric: "Agreed" })

                    } else {
                        navigation.navigate('Color Selection', { isBiometrySet: userOption, biometric: "Disagreed" })
                    }
                }
            });
    }
    const touchIdFunc = () => {
        TouchID.authenticate('', optionalConfigObject).then((success) => {
            console.log('touchIdFunc success', success);
            if (success) {
                setIsBiometrySet(true)
                navigationFunc()
            }
        })
            .catch((err) => {
                console.log('touchIdFunc error', err);
            })
    }

    const androidBiometric = async () => {
        //android
        let epochTimeSeconds = Math.round((new Date()).getTime() / 1000).toString()
        let payload = epochTimeSeconds + 'some message'
        const { available, biometryType } = await rnBiometrics.isSensorAvailable()
        rnBiometrics.createKeys()
            .then((resultObject) => {
                const { publicKey } = resultObject
                console.log(publicKey)
                //   sendPublicKeyToServer(publicKey)
            })
        if (available && biometryType === BiometryTypes.TouchID || available && biometryType === BiometryTypes.FaceID) {
            return
        } else if (available && biometryType === BiometryTypes.Biometrics) {
            console.log('Biometrics is supported????', biometryType);
            rnBiometrics.biometricKeysExist()
                .then((resultObject) => {
                    const { keysExist } = resultObject

                    if (keysExist) {
                        console.log('Keys exist')
                        rnBiometrics.createSignature({
                            promptMessage: 'Sign in',
                            payload: payload
                        })
                            .then((resultObject) => {
                                const { success, signature } = resultObject

                                if (success) {
                                    console.log(signature)
                                    setIsBiometrySet(true)
                                    navigationFunc()
                                    //   verifySignatureWithServer(signature, payload)
                                    // rnBiometrics.simplePrompt({ promptMessage: 'Confirm fingerprint' })
                                    //     .then((resultObject) => {
                                    //         const { success } = resultObject

                                    //         if (success) {
                                    //             console.log('successful biometrics provided')
                                    //         } else {
                                    //             console.log('user cancelled biometric prompt')
                                    //         }
                                    //     })
                                    //     .catch(() => {
                                    //         console.log('biometrics failed')
                                    //     })
                                }
                            })
                    } else {
                        console.log('Keys do not exist or were deleted')
                    }
                })
        } else {
            console.log('Biometrics not supported', biometryType);
        }
        console.log('testing????????', biometryType, BiometryTypes, available);
    }
    const iosBiometric = () => {
        //ios
        if (userOption === "Yes") {
            TouchID.isSupported(optionalConfigObject)
                .then(biometryType => {
                    console.log(`biometryType: '${biometryType}'`);
                    if (biometryType === 'FaceID' || biometryType === "TouchID") {
                        touchIdFunc()
                    } else {
                        touchIdFunc()
                    }
                })
                .catch(error => {
                    console.log("iosBiometric error", error);
                });
        }
        else {
            setIsBiometrySet(false)
            navigationFunc()
            // navigation.navigate('Color Selection', { isBiometrySet: userOption })
        }
    }
    const onPressRadioButton = (radioButtonsArray) => {
        let a = radioButtonsArray.filter(a => a.selected == true)
        setUserOption(a[0]?.value)

        setRadioButtons(radioButtonsArray);
    }
    return (
        <View style={styles.safeArea}>
            <ImageBackground
                source={require("resources/img/login-background.png")}
                resizeMode="cover"
                style={{ flex: 1 }}
            >
                <ScrollView>
                    <View style={styles.logoImageContainer}>
                        {theme.mode === "Dark" ? (
                            <Image
                                source={require("resources/img/naturAlly-logo-dark.png")}
                                style={styles.imageLogo}
                            />
                        ) : (
                            <Image
                                source={require("resources/img/naturAlly-logo-light.png")}
                                style={styles.imageLogo}
                            />
                        )}
                        {biometric == "Biometrics" ?
                            (
                                <Text style={styles.logoTextOne}>
                                    {t("FaceID.WelComeHeadingTouchID")}
                                </Text>
                            ) : (
                                <Text style={styles.logoTextOne}>
                                    {t("FaceID.WelComeHeadingFaceID")}
                                </Text>

                            )
                        }
                    </View>
                    <View style={styles.questioContainer}>
                        {biometric == "Biometrics" ?
                            (
                                <Text style={styles.quesText}>
                                    {t("FaceID.touchIdQue")}
                                </Text>
                            ) : (
                                <Text style={styles.quesText}>
                                    {t("FaceID.faceIdQue")}
                                </Text>
                            )}
                        <View style={styles.radiobtnContainer}>
                            <LinearGradient colors={theme.DARK_GRADIENT_1} style={styles.radiobtnInnerContainer}>
                                <RadioGroup
                                    radioButtons={radioButtons}
                                    onPress={onPressRadioButton}
                                    containerStyle={styles.radiobtnGroup}
                                />
                            </LinearGradient>
                        </View>
                        <TouchableOpacity style={styles.iconBtn} onPress={() =>
                            Platform.OS === "android" ? androidBiometric() : iosBiometric()}
                        >
                            {/* <TouchableOpacity style={styles.iconBtn} onPress={() => test()}> */}
                            {themeColor === theme.PRIMARY_GREEN ? (
                                <Image
                                    source={require("resources/img/next-btn-green-icon.png")}
                                    style={styles.imageIcon}
                                />
                            ) : themeColor === theme.PRIMARY_YELLOW ? (
                                <Image
                                    source={require("resources/img/next-btn-yellow-icon.png")}
                                    style={styles.imageIcon}
                                />
                            ) : themeColor === theme.PRIMARY_BLUE ? (
                                <Image
                                    source={require("resources/img/next-btn-blue-icon.png")}
                                    style={styles.imageIcon}
                                />
                            ) : themeColor === theme.PRIMARY_RED ? (
                                <Image
                                    source={require("resources/img/next-btn-pink-icon.png")}
                                    style={styles.imageIcon}
                                />
                            ) : (
                                <Image
                                    source={require("resources/img/next-btn-icon.png")}
                                    style={styles.imageIcon}
                                />
                            )}
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </ImageBackground>
        </View>
    );
}