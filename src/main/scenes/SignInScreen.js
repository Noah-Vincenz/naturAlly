import React, { useState } from "react";
import {
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  ImageBackground,
} from "react-native";
import {
  BLACK,
  DARK_BACKGROUND_1,
  PRIMARY_ORANGE_DARK,
  GREY_EXTRA_DARK,
  DARK_BACKGROUND_2,
  DARK_BACKGROUND_3,
  GREY_DARK,
  GREY_LIGHT,
  GREY_MEDIUM,
  BLUE_MEDIUM,
  BLUE_DARK,
  GREEN_FOREST,
  GREY_EXTRA_LIGHT,
  WHITE_DARK,
  GREEN_HOME_DARK,
  DARK_BACKGROUND,
  ORANGE_RISK,
  ORANGE_RISK_DARK,
  GREEN_TARGETS_DARK,
} from "../resources/styles/colours";
import {
  FONT_SIZE_STANDARD,
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_LARGE,
  FONT_SIZE_LOGO,
  FONT_SIZE_SMALL,
  FONT_WEIGHT_REGULAR,
} from "../resources/styles/typography";
import { FONT_SIZE_STANDARD_SMALL } from "../resources/styles/typography";
import { useTranslation } from "react-i18next";
import { Icon } from "react-native-elements";
import { useSelector, useDispatch } from "react-redux";
import { switchTheme } from "../util/theme/ThemeAction";
import { LightTheme, DarkTheme } from "../util/theme/Themes";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { FONT_FAMILY_NETTO_PRO } from "../resources/styles/fontfamily.js";
import Inputfield from "../components/Inputfield.js";

export function SignInScreen(props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [closePassword, setClosePassword] = useState(true);
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const dispatchTheme = useDispatch();

  const { t } = useTranslation();
  const styles = getStyles(theme);

  const handleSignIn = () => {
    console.log("button pressed");
  };

  return (
    <SafeAreaView style={[styles.safeArea]}>
      <ImageBackground
        source={require("../resources/img/login-background.png")}
        resizeMode="cover"
        style={{ flex: 1 }}
      >
        <ScrollView>
          <View style={styles.LogoImageContainer}>
            {theme.mode === "Dark" ? (
              <Image
                source={require("../resources/img/naturAlly-logo-dark.png")}
                style={styles.imageLogo}
              />
            ) : (
              <Image
                source={require("../resources/img/naturAlly-logo-light.png")}
                style={styles.imageLogo}
              />
            )}
            <Text style={[styles.LogoTextOne]}>
              {t("Login.HeadingTextPrimary")}
            </Text>
            <Text style={[styles.LogoTextTwo]}>
              {t("Login.HeadingTextSecondry")}
            </Text>
          </View>
          <View style={styles.formContainer}>
            <View style={styles.inputFieldContainer}>
              <Inputfield
                style={[styles.inputStyle]}
                value={email}
                onChangeText={(val) => setEmail(val)}
                labelText={t("Login.EmailPlaceholder")}
                activeIcon={require("../resources/img/message-active.png")}
                inActiveIcon={require("../resources/img/message-inactive.png")}
              />
            </View>
            <View style={styles.inputFieldContainer}>
              <Inputfield
                style={[styles.inputStyle]}
                style={styles.inputStyle}
                value={password}
                onChangeText={(val) => setPassword(val)}
                labelText={t("Login.PasswordPlaceholder")}
                activeIcon={
                  closePassword
                    ? require("../resources/img/eye-close-active.png")
                    : require("../resources/img/eye-active.png")
                }
                inActiveIcon={require("../resources/img/eye-close-inactive.png")}
                secureTextEntry={closePassword}
                onIconPress={() => setClosePassword(!closePassword)}
              />
            </View>
            <TouchableOpacity style={[styles.fogotPassContainer]}>
              <Text style={styles.forgotPassText}>
                {t("Login.ForgotPassword")}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.IconBtn} onPress={handleSignIn}>
              <Image
                source={require("../resources/img/next-btn-icon.png")}
                style={styles.imageIcon}
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={styles.BottomLinkContainer}
            // onPress={() => props.navigation.navigate("Register")}
          >
            <Text style={styles.BottomLinkText}>
              {t("Login.BottomLink")}{" "}
              <Text style={{ color: PRIMARY_ORANGE_DARK }}>
                {t("Login.BottomActiveLink")}
              </Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
}

const getStyles = (theme) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
    },
    LogoImageContainer: {},
    fogotPassContainer: {
      marginTop: wp("5%"),
    },
    forgotPassText: {
      textAlign: "right",
      fontSize: FONT_SIZE_SMALL,
      color: GREY_DARK,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    inputStyle: {
      borderBottomWidth: 0.6,
      borderColor: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      paddingRight: wp("20%"),
      paddingLeft: Platform.OS === "ios" ? wp("1%") : 0,
      paddingBottom: Platform.OS === "ios" ? 5 : 3,
      color: theme.PRIMARY_TEXT_COLOR,
    },
    imageLogo: {
      width: wp("25%"),
      height: wp("25%"),
      alignSelf: "center",
      marginTop: hp("5%"),
    },
    LogoTextOne: {
      color: theme.PRIMARY_TEXT_COLOR,
      textAlign: "center",
      marginTop: hp("4%"),
      fontSize: FONT_SIZE_STANDARD_LARGE,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    LogoTextTwo: {
      color: theme.SECONDARY_TEXT_COLOR,
      opacity: 0.6,
      textAlign: "center",
      marginTop: hp("1%"),
      fontSize: FONT_SIZE_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    formContainer: {
      width: wp("90%"),
      alignSelf: "center",
      marginTop: hp("4%"),
    },
    inputLabelText: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
      color: GREY_DARK,
    },
    inputFieldContainer: {
      marginTop: hp("1%"),
    },
    separator: {
      marginTop: hp("10%"),
    },
    IconBtn: {
      width: wp("20%"),
      height: wp("20%"),
      alignSelf: "center",
      marginTop: hp("5%"),
    },
    BottomLinkContainer: {
      marginTop: hp("4%"),
      alignSelf: "center",
    },
    BottomLinkText: {
      color: GREY_DARK,
      textAlign: "center",
      fontFamily: FONT_FAMILY_NETTO_PRO,
      fontSize: FONT_SIZE_SMALL,
    },
    ButtonContainer: {},
    imageIcon: {
      width: wp("20%"),
      height: wp("20%"),
    },
  });
