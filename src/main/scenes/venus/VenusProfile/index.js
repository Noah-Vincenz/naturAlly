import React, { useState } from "react";
import {
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  Image
} from "react-native";
import Button from "../../components/Button";
import { 
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
  BORDER_RADIUS_3
} from "resources/styles/typography";
import { 
  WHITE_DARK,
  GREY_MEDIUM ,
  YELLOW,
  GREY_EXTRA_DARK_1,
  GREY_NORMAL,
  GREY_EXTRA_DARK,
  DARK_NORMAL,
  BLACK,
  GREY_DARK
} from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from 'resources/styles/fontfamily';
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./style";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";




export function VenusProfile({ navigation }) {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);
  const [modalVisible, setModalVisible] = useState(false);
  const data = [
    { val: 1, color1: theme.PRIMARY_YELLOW },
    { val: 2, color1: theme.PRIMARY_YELLOW },
    { val: 3, color1: theme.PRIMARY_YELLOW },
    { val: 4, color1: theme.PRIMARY_YELLOW },
    { val: 5, color1: theme.PRIMARY_BORDER_COLOR },
    { val: 6, color1: theme.PRIMARY_BORDER_COLOR },
    { val: 7, color1: theme.PRIMARY_BORDER_COLOR },
  ];
  return (
    <View style={styles.safeArea}>
      <TouchableOpacity
        style={styles.riskProfilecard}
        onPress={() => navigation.navigate("")}
      >

       {/*  */}

       <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
          setModalVisible(!modalVisible);
        }}
      >
        <View
          style={{
            position: "relative",
            borderTopRightRadius: wp('6%'),
            borderTopLeftRadius: wp('6%'),
            paddingBottom:hp('20%') ,
            position: "absolute",
            bottom: 0,
            width: wp('100%'),
            backgroundColor:theme.PRIMARY_BORDER_COLOR
          }}
        >
          <View style={styles.modalInnerContainer}>
            <View style={styles.containerOne}>
              <View style={styles.logoInnerContainer}>
                <Image
                  source={require("../../../resources/img/header-logo-yellow.png")}
                  style={{
                    width: wp('12%'),
                    height: wp('12%'),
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
                  Congratuations! You have successfully assessed your risk
                  profile:{" "}
                </Text>
              </View>
            </View>
            <View style={styles.RiskProfileContainer}>
              <Text
                style={{
                  color: theme.PRIMARY_TEXT_COLOR,
                  fontSize: FONT_SIZE_SMALL,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                  marginLeft:wp('1%')
                }}
              >
                Risk Profile
              </Text>
            </View>
            <View style={styles.containertwo}>
              <View>
                <Text
                  style={{
                    fontSize: FONT_SIZE_EXTRA_SMALL,
                    color: theme.SECONDARY_TEXT_COLOR,
                    fontFamily: FONT_FAMILY_NETTO_PRO,
                  }}
                >
                  4- Conservative
                </Text>
              </View>
              <View>
                <Text
                  style={{
                    //marginRight: 20,
                    fontSize: FONT_SIZE_EXTRA_SMALL,
                    color:theme.PRIMARY_YELLOW,
                    fontFamily:FONT_FAMILY_NETTO_PRO,
                  }}
                >
                  4 out of 7 SRRI
                </Text>
              </View>
            </View>

            <View style={styles.containerthree}>
              {data.map((item, index) => (
                <View
                  colors={[item.color1]}
                  style={{
                    width: wp('12%'),
                    borderRadius: BORDER_RADIUS_3,
                    borderWidth: 1,
                    borderColor: BLACK,
                    backgroundColor:item.color1
                  }}
                >
                  <View key={index}>
                    <Text style={{ color: item.color1, fontSize: FONT_SIZE_EXTRA_SMALL }}>
                      {item.val}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
            <View style={styles.textNewContainer}>
              <Text
                style={{
                  fontSize: FONT_SIZE_EXTRA_SMALL,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                  color: theme.SECONDARY_TEXT_COLOR,
                }}
              >
                For investors who seek current income and stability and are less
                concerned about growth.
              </Text>
            </View>
            <View style={styles.DoneBtnContainer}>
              <Button
                backgroundColor={theme.PRIMARY_YELLOW}
                btnTitle="DONE"
                navigation={navigation}
                btnTextColor={GREY_EXTRA_DARK_1}
                fontSize={FONT_SIZE_SMALL}
                fontFamily={FONT_FAMILY_NETTO_PRO}
                onPressData={() => setModalVisible(false)}
              />
            </View>
          </View>
        </View>
      </Modal>

      {/*  */}

        <View style={styles.riskProfileTextContainer}>
          <Text
            style={{ fontSize: FONT_SIZE_EXTRA_SMALL, color: theme.PRIMARY_TEXT_COLOR, fontFamily: FONT_FAMILY_NETTO_PRO}}
          >
            Risk Profile
          </Text>
        </View>
        <View style={styles.NumberContainer}>
          <Text
            style={{
              color: YELLOW,
              fontSize: FONT_SIZE_EXTRA_SMALL,
              textAlign: "center",
            }}
          >
            5
          </Text>
        </View>
      </TouchableOpacity>
      <View style={styles.paragraphTextContainer}>
        <Text
          style={{ color: theme.SECONDARY_TEXT_COLOR, fontFamily: FONT_FAMILY_NETTO_PRO, opacity: 0.6 }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec porta
          tincidunt mi, ut bibendum orci. Aliquam porttitor, ex ut mattis
          dictum, libero turpis accumsan orci, nec elementum ipsum tortor at
          arcu Lorem ipsum dolor sit amet, consectetur adipiscing elit.{" "}
        </Text>
      </View>
      <View style={styles.AccessbuttonContainer}>
        <Button
          backgroundColor={YELLOW}
          btnTitle="ASSESS"
          navigation={navigation}
          btnTextColor={GREY_EXTRA_DARK_1}
          fontSize={FONT_SIZE_SMALL}
          fontFamily={FONT_FAMILY_NETTO_PRO}
          onPressData={() => setModalVisible(true)}
        />
      </View>
      <View style={styles.completeRiskBtnContainer}>
        <Button
          backgroundColor={GREY_EXTRA_DARK}
          btnTitle="Complete Risk Profile"
          navigation={navigation}
          btnTextColor={WHITE_DARK}
          fontSize={FONT_SIZE_SMALL}
          fontFamily={FONT_FAMILY_NETTO_PRO}
          onPressData={()=>navigation.navigate('CompleteRiskProfile')}
        />
      </View>
    </View>
  );
}

