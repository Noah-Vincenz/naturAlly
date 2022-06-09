import React, { useState, useEffect } from "react";
import { View, Image, Text, Modal, ImageBackground } from "react-native";
import { useSelector } from "react-redux";
import { getStyles } from "./style";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_SMALL,
  FONT_SIZE_STANDARD_SMALL,
} from "../../../resources/styles/typography";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { useTranslation } from "react-i18next";

export const Earth = ({ navigation }) => {
  const [postCode, setPostCode] = useState("");
  const [modalVisible, setModalVisible] = useState(true);

  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);

  useEffect(() => {
    setTimeout(() => {
      navigation.navigate("QuestAnsr");
    }, 1000);
  }, []);

  return (
    <View style={styles.Container}>
      <View style={styles.modalEarth}>
        <Modal
          animationType="slide"
          transparent={false}
          visible={modalVisible}
          onRequestClose={() => {
            Alert.alert("Modal has been closed.");
            setModalVisible(!modalVisible);
          }}
        >
          <View
            style={{ backgroundColor: theme.PRIMARY_BACKGROUND_COLOR, flex: 1 }}
          >
            <Text
              style={{
                color: theme.PRIMARY_TEXT_COLOR,
                textAlign: "center",
                fontSize: FONT_SIZE_STANDARD_SMALL,
                fontFamily: FONT_FAMILY_NETTO_PRO,
              }}
            >
              {t("Impact.Screens.EarthHeadingText")}
            </Text>
            <Image
              source={require("resources/img/impact-logo.png")}
              style={styles.logoImage}
            />
            <View style={styles.innerContainer}>
              <ImageBackground
                source={require("resources/img/popup-text-background.png")}
                resizeMode="cover"
                style={{
                  flex: 1,
                  height: hp("54%"),
                  width: wp("90%"),
                  alignSelf: "center",
                }}
              >
                <View style={styles.headingTextContainer}>
                  <Text style={styles.headingText}>{t("Impact.Screens.EarthText2")}</Text>
                </View>
                <View style={styles.paragraphContainer}>
                  <Text
                    style={[
                      styles.paragraphText,
                      { fontSize: FONT_SIZE_EXTRA_SMALL, opacity: 1 },
                    ]}
                  >
                    {t("Impact.Screens.ESGProfileText")}
                  </Text>
                  <Text
                    style={[
                      styles.paragraphText,
                      {
                        fontSize: FONT_SIZE_EXTRA_SMALL,
                        opacity: 0.8,
                        marginTop: hp("1%"),
                      },
                    ]}
                  >
                     {t("Impact.Screens.ESGParagraphText")}
                  </Text>
                  <Text
                    style={{
                      fontSize: FONT_SIZE_EXTRA_SMALL,
                      color: theme.PRIMARY_TEXT_COLOR,
                      textAlign: "center",
                      marginTop: hp("1%"),
                    }}
                  >
                    +
                  </Text>
                  <Text
                    style={[
                      styles.paragraphText,
                      { fontSize: FONT_SIZE_EXTRA_SMALL, opacity: 1 },
                    ]}
                  >
                    {t("Impact.Screens.SDGProfileText")}            
                  </Text>
                  <Text
                    style={[
                      styles.paragraphText,
                      {
                        fontSize: FONT_SIZE_EXTRA_SMALL,
                        opacity: 0.8,
                        marginTop: hp("1%"),
                      },
                    ]}
                  >
                    {t("Impact.Screens.SDGParagraphText")}
                  </Text>
                  <Text
                    style={{
                      fontSize: FONT_SIZE_EXTRA_SMALL,
                      color: theme.PRIMARY_TEXT_COLOR,
                      textAlign: "center",
                      marginTop: hp("1%"),
                    }}
                  >
                    =
                  </Text>
                  <Text
                    style={[
                      styles.paragraphText,
                      { fontSize: FONT_SIZE_EXTRA_SMALL, opacity: 1 },
                    ]}
                  >
                    {t("Impact.Screens.PersonalNaturallyText")}
                  </Text>
                </View>
              </ImageBackground>
            </View>
            <View style={styles.BottomContainer}>
              <Image
                source={require("resources/img/naturAlly-logo-dark.png")}
                style={styles.bottomImageLogo}
              />
              <Text style={styles.loadingText}>{t("Impact.Screens.LoadingText")}</Text>
            </View>
          </View>
        </Modal>
      </View>
    </View>
  );
};
