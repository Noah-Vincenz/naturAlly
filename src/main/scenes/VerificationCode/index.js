import React, { useState, useRef } from "react";
import {
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  Image,
  ImageBackground,
  ScrollView,
} from "react-native";
import SmoothPinCodeInput from "react-native-smooth-pincode-input";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./style";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { FONT_SIZE_STANDARD_LARGE } from "resources/styles/typography";

export function VerificationCode({ navigation }) {
  const [code, setCode] = useState("");
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);
  return (
    <SafeAreaView style={styles.safeArea}>
      <ImageBackground
        source={require("resources/img/login-background.png")}
        resizeMode="cover"
        style={{ flex: 1 }}
      >
        <ScrollView>
          <View style={styles.LogoImageContainer}>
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
          </View>
          <Text style={styles.HeadingText}>{t("VerificationCode.HeadingText")}</Text>
          <View style={styles.paragraphContainer}>
            <Text style={styles.paragraphText}>
              {t("VerificationCode.ParagraphText")}
            </Text>
          </View>
          <View style={styles.otpinputcontainer}>
            <SmoothPinCodeInput
              cellStyle={{
                borderBottomWidth: 2,
                borderColor: theme.PRIMARY_BORDER_COLOR,
                marginLeft: wp("2%"),
                marginRight: wp("2%"),
              }}
              cellStyleFocused={{
                borderColor: theme.ORANGE,
              }}
              textStyle={{
                fontSize: FONT_SIZE_STANDARD_LARGE,
                color: theme.ORANGE,
                fontFamily: FONT_FAMILY_NETTO_PRO,
              }}
              textStyleFocused={{}}
              value={code}
              onTextChange={(codedata) => {
                setCode(codedata);
              }}
            />
          </View>
          <View style={styles.bottomLinkContainer}>
            <Text style={styles.bottomLinkText}>
              {t("VerificationCode.BottomLink")}
              <Text
                style={{
                  color: theme.ORANGE,
                }}
              >
               {t("VerificationCode.BottomActiveLink")}
              </Text>
            </Text>
          </View>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={()=>navigation.navigate("Color Selection")}
            // onPress={handleSignIn}
          >
            <Image
              source={require("resources/img/next-btn-icon.png")}
              style={styles.imageIcon}
            />
          </TouchableOpacity>
        </ScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
}
