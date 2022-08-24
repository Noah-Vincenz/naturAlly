import React, { useRef, useState } from "react";
import {
    Text,
    View,
    SafeAreaView,
    TouchableOpacity,
    ScrollView,
    Image,
    ImageBackground,
} from "react-native";
import { PRIMARY_ORANGE_DARK, BLACK } from "resources/styles/colours";
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from "react-redux";
import Inputfield from "../components/Inputfield";
import { getStyles } from "./style";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast, { DURATION } from "react-native-easy-toast";
import { setAsyncStorage, getAsyncStorage } from "../../util/StorageHelper";
import { restoreUsertoken } from "../../util/userReducerAction/userAction";

export function NewPasswordScreen({ navigation }) {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [closePassword, setClosePassword] = useState(true);
    const [closePassword1, setClosePassword1] = useState(true);
    const theme = useSelector((state) => state.ThemeReducer.theme);
    const themeColor = useSelector((state) => state.ThemeReducer.color);
    let blanktoast = useRef(null);

    const { t } = useTranslation();
    const styles = getStyles(theme, themeColor);

    const dispatch = useDispatch();

    const handleSignIn = () => {
        if (password === "") {
            blanktoast.show("New Password can't be empty", 1000);
            return false;
        } else if (confirmPassword === "") {
            blanktoast.show("Confirm Password can't be empty", 1000);
            return false;
        } else if (password !== confirmPassword) {
            blanktoast.show("New Password and Confirm Password should be same", 1000);
            return false;
        } else {
            AsyncStorage.getItem("User_data").then((User_data) => {
                if (User_data) {
                    const userData = JSON.parse(User_data);
                    userData.password = password
                    setAsyncStorage('User_data', userData).then((data) => {
                        console.log('qwert', data);
                        dispatch(restoreUsertoken(userData))
                        setTimeout(() => {
                            navigation.navigate('Sign In')
                        }, 200);
                    })
                } else {
                    blanktoast.show("No account found", 1000);
                }
            });
        }
    };

    const eyeActiveIcon =
        themeColor === theme.PRIMARY_GREEN
            ? require("resources/img/eye-active-green.png")
            : themeColor === theme.PRIMARY_YELLOW
                ? require("resources/img/eye-active-yellow.png")
                : themeColor === theme.PRIMARY_BLUE
                    ? require("resources/img/eye-active-blue.png")
                    : themeColor === theme.PRIMARY_RED
                        ? require("resources/img/eye-active-pink.png")
                        : require("resources/img/eye-active.png");

    const eyeInActiveIcon =
        themeColor === theme.PRIMARY_GREEN
            ? require("resources/img/eye-close-active-green.png")
            : themeColor === theme.PRIMARY_YELLOW
                ? require("resources/img/eye-close-active-yellow.png")
                : themeColor === theme.PRIMARY_BLUE
                    ? require("resources/img/eye-close-active-blue.png")
                    : themeColor === theme.PRIMARY_RED
                        ? require("resources/img/eye-close-active-pink.png")
                        : require("resources/img/eye-close-active.png");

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
                            {t("Login.HeadingTextPrimary")}
                        </Text>
                        <Text style={styles.logoTextTwo}>
                            {t("Login.HeadingTextSecondry")}
                        </Text>
                    </View>
                    <View style={styles.formContainer}>
                        <View style={styles.inputFieldContainer}>
                            <Inputfield
                                style={styles.inputStyle}
                                value={password}
                                onChangeText={(val) => setPassword(val)}
                                labelText={t("ForgotPassword.NewPassword")}
                                activeIcon={closePassword ? eyeInActiveIcon : eyeActiveIcon}
                                inActiveIcon={require("resources/img/eye-close-inactive.png")}
                                secureTextEntry={closePassword}
                                onIconPress={() => setClosePassword(!closePassword)}
                                autoCapitalize="none"
                            />
                        </View>
                        <View style={styles.inputFieldContainer}>
                            <Inputfield
                                style={styles.inputStyle}
                                value={confirmPassword}
                                onChangeText={(val) => setConfirmPassword(val)}
                                labelText={t("ForgotPassword.ConfirmPassword")}
                                activeIcon={closePassword1 ? eyeInActiveIcon : eyeActiveIcon}
                                inActiveIcon={require("resources/img/eye-close-inactive.png")}
                                secureTextEntry={closePassword1}
                                onIconPress={() => setClosePassword1(!closePassword1)}
                                autoCapitalize="none"
                            />
                        </View>

                        <TouchableOpacity style={styles.iconBtn} onPress={handleSignIn}>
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
                    <TouchableOpacity
                        style={styles.bottomLinkContainer}
                        onPress={() => navigation.navigate("Sign Up")}
                    >
                        <Text style={styles.bottomLinkText}>
                            {t("Login.BottomLink")}{"  "}
                            <Text style={{ color: themeColor }}>
                                {t("Login.BottomActiveLink")}
                            </Text>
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
        </View>
    );
}