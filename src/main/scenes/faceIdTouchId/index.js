import React, { useState, useEffect } from "react";
import {
    Text,
    View,
    //   SafeAreaView,
    TouchableOpacity,
    ScrollView,
    Image,
    ImageBackground,
} from "react-native";
// import { PRIMARY_ORANGE_DARK, BLACK } from "resources/styles/colours";
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from "react-redux";
import { getStyles } from "./style";
// import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
// import Toast, { DURATION } from "react-native-easy-toast";
import { setAsyncStorage } from "../../util/StorageHelper";
import { restoreUsertoken } from "../../util/userReducerAction/userAction";
import ReactNativeBiometrics, { BiometryTypes } from 'react-native-biometrics'
import TouchID from "react-native-touch-id";
import RadioGroup from 'react-native-radio-buttons-group'
import LinearGradient from "react-native-linear-gradient";
import { getAsyncStorage } from "../../util/StorageHelper";

export function FaceIdTouchId({ navigation }) {

    const theme = useSelector((state) => state.ThemeReducer.theme);
    const themeColor = useSelector((state) => state.ThemeReducer.color);
    const dispatch = useDispatch();

    const { t } = useTranslation();
    const styles = getStyles(theme, themeColor);

    const rnBiometrics = new ReactNativeBiometrics({ allowDeviceCredentials: true })

    const radioButtonsData = [{
        id: '1', // acts as primary key, should be unique and non-empty string
        label: (
            <Text style={{ color: theme.PRIMARY_TEXT_COLOR }}>Yes</Text>
        ),
        color: '#fff',
        value: 'Yes',
        "selected": true,
        containerStyle: { marginVertical: '5%', alignItems: 'flex-start' }
    },
    {
        id: '2',
        label: (
            <Text style={{ color: theme.PRIMARY_TEXT_COLOR }}>No</Text>
        ),
        color: '#fff',
        value: 'No'
    }]

    const optionalConfigObject = {
        title: 'Authentication Required', // Android
        imageColor: '#e00606', // Android
        imageErrorColor: '#ff0000', // Android
        sensorDescription: 'Touch sensor', // Android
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
                console.log('/////');
                if (userTokenFromStorage != null && userTokenFromStorage != undefined) {
                    dispatch(restoreUsertoken(userTokenFromStorage));
                    if (userOption === "Yes") {
                        navigation.navigate('Color Selection', { isBiometrySet: userOption, biometric:"Agreed" })

                    } else {
                        navigation.navigate('Color Selection', { isBiometrySet: userOption, biometric:"Disagreed" })
                    }
                }
            });
    }
    const touchIdFunc = () => {
        TouchID.authenticate('', optionalConfigObject).then((success) => {
            console.log('faceid h true h', success);
            if (success) {
                setIsBiometrySet(true)
                navigationFunc()
            }
        })
            .catch((err) => {
                console.log('face id nhi h err', err);
            })
    }
    const test = () => {
        if (userOption === "Yes") {
            TouchID.isSupported(optionalConfigObject)
                .then(biometryType => {
                    console.log('asdsdfdg', biometryType);
                    if (biometryType === 'FaceID' || biometryType === "TouchID") {
                        touchIdFunc()
                    } else {
                        touchIdFunc()
                    }
                })
                .catch(error => {
                    console.log("errrrrr", error);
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
                        <Text style={styles.logoTextOne}>
                            {t("FaceID.WelComeHeading")}
                        </Text>
                    </View>
                    <View style={styles.questioContainer}>
                        <Text style={styles.quesText}>
                            {t("FaceID.faceIdQue")}
                        </Text>
                        <View style={styles.radiobtnContainer}>
                            <LinearGradient colors={theme.DARK_GRADIENT_1} style={styles.radiobtnInnerContainer}>
                                <RadioGroup
                                    radioButtons={radioButtons}
                                    onPress={onPressRadioButton}
                                    containerStyle={styles.radiobtnGroup}
                                />
                            </LinearGradient>
                        </View>
                        <TouchableOpacity style={styles.iconBtn} onPress={() => test()}>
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