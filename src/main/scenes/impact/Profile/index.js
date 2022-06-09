import React, { useState, useEffect } from "react";
import {
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  Image,
  Dimensions,
  ScrollView,
} from "react-native";
import Button from "../../components/Button";
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
  BORDER_RADIUS_3,
} from "resources/styles/typography";
import {
  WHITE_DARK,
  GREY_MEDIUM,
  YELLOW,
  GREY_EXTRA_DARK_1,
  GREY_NORMAL,
  GREY_EXTRA_DARK,
  DARK_NORMAL,
  BLACK,
  GREY_DARK,
  PRIMARY_ORANGE_DARK,
  RED_FINANCE,
} from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./style";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import LinearGradient from "react-native-linear-gradient";
import { ProgressChart } from "react-native-chart-kit";
import { CircularProgressBase } from "react-native-circular-progress-indicator";

export function Profile({ navigation, route }) {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);
  const [modalVisible, setModalVisible] = useState(false);
  const [count, setCount] = useState(0);
  const [reaccess, setReaccess] = useState(false);

  const data = [
    { val: 1, color1: theme.PRIMARY_BLUE },
    { val: 2, color1: theme.PRIMARY_BLUE },
    { val: 3, color1: theme.PRIMARY_BLUE },
    { val: 4, color1: theme.PRIMARY_BLUE },
  ];

  const props = {
    activeStrokeWidth: 6,
    inActiveStrokeWidth: 6,
  };

  useEffect(() => {
    if (route.params !== undefined) {
      setCount(route.params.profileCount);
      setModalVisible(true);
      setReaccess(true);
    } else {
      setCount(0);
      //setModalVisible(true)
    }
  }, []);

  return (
    <View
      style={[
        styles.safeArea,
        modalVisible ? { opacity: 0.2 } : { opacity: 1 },
      ]}
    >
      <ScrollView>
        <TouchableOpacity
          style={styles.riskProfilecard}
          onPress={() => navigation.navigate("")}
        >
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => {
              Alert.alert("Modal has been closed.");
              setModalVisible(!modalVisible);
            }}
          >
            <LinearGradient
              colors={["#343333", "#131313"]}
              style={{
                position: "relative",
                borderTopRightRadius: wp("6%"),
                borderTopLeftRadius: wp("6%"),
                paddingBottom: hp("3%"),
                position: "absolute",
                bottom: 0,
                width: wp("100%"),
                borderColor: "#5a5858",
              }}
            >
              <View style={styles.modalInnerContainer}>
                <View style={styles.containerOne}>
                  <View style={styles.logoInnerContainer}>
                    <Image
                      source={require("resources/img/impact-logo.png")}
                      style={{
                        width: wp("12%"),
                        height: wp("12%"),
                      }}
                    />
                  </View>

                  <View style={styles.logoInnerTextContainer}>
                    <Text
                      style={{
                        color: theme.PRIMARY_TEXT_COLOR,
                        fontFamily: FONT_FAMILY_NETTO_PRO,
                        fontSize: FONT_SIZE_SMALL,
                      }}
                    >
                      {t('Impact.Screens.ProfileModalHeadingText')}
                    </Text>
                  </View>
                </View>
                <View style={styles.riskProfileContainer}>
                  <Text
                    style={{
                      color: theme.PRIMARY_TEXT_COLOR,
                      fontSize: FONT_SIZE_SMALL,
                      fontFamily: FONT_FAMILY_NETTO_PRO,
                      marginLeft: wp("1%"),
                    }}
                  >
                    {t('Impact.Screens.SustainabilityText')}
                  </Text>
                </View>
                <View style={styles.containerTwo}>
                  <View>
                    <Text
                      style={{
                        fontSize: FONT_SIZE_EXTRA_SMALL,
                        color: theme.PRIMARY_TEXT_COLOR,
                        opacity: 0.6,
                        fontFamily: FONT_FAMILY_NETTO_PRO,
                      }}
                    >
                      4- Success
                    </Text>
                  </View>
                  <View>
                    <Text
                      style={{
                        //marginRight: 20,
                        fontSize: FONT_SIZE_EXTRA_SMALL,
                        color: theme.PRIMARY_BLUE,
                        fontFamily: FONT_FAMILY_NETTO_PRO,
                      }}
                    >
                      4 out of 4
                    </Text>
                  </View>
                </View>

                <View style={styles.containerThree}>
                  {data.map((item, index) => (
                    <LinearGradient
                      colors={["#5EBAFC", "#1380BD"]}
                      style={{
                        width: wp("20%"),
                        borderRadius: BORDER_RADIUS_3,
                        height: hp("2%"),
                      }}
                    >
                      <View key={index}>
                        <Text
                          style={{
                            color: item.color1,
                            fontSize: FONT_SIZE_EXTRA_SMALL,
                          }}
                        ></Text>
                      </View>
                    </LinearGradient>
                  ))}
                </View>
                <View style={styles.textNewContainer}>
                  <Text
                    style={{
                      fontSize: FONT_SIZE_EXTRA_SMALL,
                      fontFamily: FONT_FAMILY_NETTO_PRO,
                      color: theme.PRIMARY_TEXT_COLOR,
                      opacity: 0.6,
                    }}
                  >
                   {t('Impact.Screens.ModalParagraphText')} 
                  </Text>
                </View>
                <View style={styles.doneBtnContainer}>
                  <Button
                    backgroundColor={theme.PRIMARY_BLUE}
                    btnTitle={"DONE"}
                    navigation={navigation}
                    btnTextColor={theme.PRIMARY_TEXT_COLOR}
                    fontSize={FONT_SIZE_SMALL}
                    fontFamily={FONT_FAMILY_NETTO_PRO}
                    onPressData={() => {
                      setModalVisible(false);
                      setReaccess(true);
                    }}
                  />
                </View>
              </View>
            </LinearGradient>
          </Modal>

          <View style={styles.riskProfileTextContainer}>
            <Text
              style={{
                fontSize: FONT_SIZE_EXTRA_SMALL,
                color: theme.PRIMARY_TEXT_COLOR,
                fontFamily: FONT_FAMILY_NETTO_PRO,
              }}
            >
            {t('Impact.Screens.SustainabilityText')}
            </Text>
          </View>
          <View style={styles.numberContainer}>
            <Text
              style={{
                color: theme.PRIMARY_BLUE,
                fontSize: FONT_SIZE_EXTRA_SMALL,
                textAlign: "center",
              }}
            >
              {count}
            </Text>
          </View>
        </TouchableOpacity>
        {reaccess ? (
          <View
            style={{
              width: wp("90%"),
              alignSelf: "center",
              marginTop: hp("2%"),
            }}
          >
            <Text
              style={{
                color: theme.PRIMARY_TEXT_COLOR,
                opacity: 0.5,
                fontFamily: FONT_FAMILY_NETTO_PRO,
                fontSize: FONT_SIZE_EXTRA_SMALL,
              }}
            >
               {t('Impact.Screens.ParagraphOneText')}
            </Text>
          </View>
        ) : null}
        <View style={{ marginTop: hp("1%") }}></View>
        <View style={styles.accessButtonContainer}>
          <Button
            backgroundColor={theme.PRIMARY_BLUE}
            btnTitle={reaccess ? "REACCESS" : "ACCESS"}
            navigation={navigation}
            btnTextColor={theme.PRIMARY_TEXT_COLOR}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
            onPressData={() => setModalVisible(true)}
          />
        </View>
        <View style={{ marginTop: hp("1%") }}></View>
        <View style={styles.completeRiskBtnContainer}>
          <Button
            backgroundColor={GREY_EXTRA_DARK}
            btnTitle={"COMPLETE SUSTAINABILITY PROFILE"}
            navigation={navigation}
            btnTextColor={WHITE_DARK}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
            //onPressData={()=>navigation.navigate('CompleteRiskProfile')}
          />
        </View>

        {reaccess ? (
          <>
            <View style={styles.bottomTextContainer}>
              <Text
                style={{
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                  fontSize: FONT_SIZE_SMALL,
                  color: theme.PRIMARY_TEXT_COLOR,
                }}
              >
                Sustainability Profile: SUCCESS
              </Text>
            </View>

            <View style={styles.bottomChartContainer}>
              <View style={{ marginLeft: wp("4%") }}>
                <CircularProgressBase
                  {...props}
                  value={33}
                  radius={65}
                  activeStrokeColor={theme.PRIMARY_BLUE}
                  inActiveStrokeColor={BLACK}
                >
                  <CircularProgressBase
                    {...props}
                    value={50}
                    radius={55}
                    activeStrokeColor={PRIMARY_ORANGE_DARK}
                    inActiveStrokeColor={BLACK}
                  >
                    <CircularProgressBase
                      {...props}
                      value={65}
                      radius={45}
                      activeStrokeColor={theme.PRIMARY_YELLOW}
                      inActiveStrokeColor={BLACK}
                    >
                      <CircularProgressBase
                        {...props}
                        value={75}
                        radius={35}
                        activeStrokeColor={RED_FINANCE}
                        inActiveStrokeColor={BLACK}
                      >
                        <CircularProgressBase
                          {...props}
                          value={75}
                          radius={25}
                          activeStrokeColor={theme.PRIMARY_GREEN}
                          inActiveStrokeColor={BLACK}
                        />
                      </CircularProgressBase>
                    </CircularProgressBase>
                  </CircularProgressBase>
                </CircularProgressBase>
              </View>

              <View style={{ justifyContent: "center" }}>
                <View>
                  <View
                    style={{ flexDirection: "row", marginLeft: wp("1.5%") }}
                  >
                    <View
                      style={{ justifyContent: "center", marginLeft: wp("2%") }}
                    >
                      <View style={styles.dotTextContainer1}>
                        <Text>.</Text>
                      </View>
                    </View>
                    <View style={styles.textContainer}>
                      <Text style={styles.dotText}>33% Wasser & Meer</Text>
                    </View>
                  </View>
                  <View style={{ marginTop: hp("1%") }}></View>
                  <View
                    style={{ flexDirection: "row", marginLeft: wp("1.5%") }}
                  >
                    <View
                      style={{ justifyContent: "center", marginLeft: wp("2%") }}
                    >
                      <View style={styles.dotTextContainer2}>
                        <Text>.</Text>
                      </View>
                    </View>
                    <View style={styles.textContainer}>
                      <Text style={styles.dotText}>
                        25% Ernahrung & Landwirtschaft
                      </Text>
                    </View>
                  </View>
                  <View style={{ marginTop: hp("1%") }}></View>
                  <View
                    style={{ flexDirection: "row", marginLeft: wp("1.5%") }}
                  >
                    <View
                      style={{ justifyContent: "center", marginLeft: wp("2%") }}
                    >
                      <View style={styles.dotTextContainer3}>
                        <Text>.</Text>
                      </View>
                    </View>
                    <View style={styles.textContainer}>
                      <Text style={styles.dotText}>
                        19% Wohlstand & Gesundheit
                      </Text>
                    </View>
                  </View>
                  <View style={{ marginTop: hp("1%") }}></View>
                  <View
                    style={{ flexDirection: "row", marginLeft: wp("1.5%") }}
                  >
                    <View
                      style={{ justifyContent: "center", marginLeft: wp("2%") }}
                    >
                      <View style={styles.dotTextContainer4}>
                        <Text>.</Text>
                      </View>
                    </View>
                    <View style={styles.textContainer}>
                      <Text style={styles.dotText}>
                        15% Leadership & Sustainability
                      </Text>
                    </View>
                  </View>
                  <View style={{ marginTop: hp("1%") }}></View>
                  <View
                    style={{ flexDirection: "row", marginLeft: wp("1.5%") }}
                  >
                    <View
                      style={{ justifyContent: "center", marginLeft: wp("2%") }}
                    >
                      <View style={styles.dotTextContainer5}>
                        <Text>.</Text>
                      </View>
                    </View>
                    <View style={styles.textContainer}>
                      <Text style={styles.dotText}>
                        8% Verantwortungsbewusstsein
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}
