import React, { useState } from "react";
import {
  Text,
  Image,
  View,
  Modal,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { styles } from "./style";
import Header from "../../../components/Header";
import Button from "../../../components/Button";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { 
  BORDER_RADIUS_3,
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL_3
} from "../../../resources/styles/typography";
import { 
  BLACK,
  DARK_1,
  DARK_2,
  DARK_3,
  GREY_EXTRA_DARK_1,
  GREY_MEDIUM,
  WHITE_DARK,
  YELLOW,
  YELLOW_1,
  YELLOW_2,
  GREY_SHADE_1,
  GREY_SHADE_2,
  GREY_SHADE_3,
} from "../../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../../resources/styles/fontFamily";

const data = [
  { val: 1, color1: YELLOW, color2: YELLOW_1, color3: YELLOW_2 },
  { val: 2, color1: YELLOW, color2: YELLOW_1, color3: YELLOW_2 },
  { val: 3, color1: YELLOW, color2: YELLOW_1, color3: YELLOW_2 },
  { val: 4, color1: YELLOW, color2: YELLOW_1, color3: YELLOW_2 },
  { val: 5, color1: DARK_1, color2: DARK_2, color3: DARK_3 },
  { val: 6, color1: DARK_1, color2: DARK_2, color3: DARK_3 },
  { val: 7, color1: DARK_1, color2: DARK_2, color3: DARK_3 },
];

function RiskSRRI({ navigation }) {
  const [modalVisible, setModalVisible] = useState(true);
  return (
    <View style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <Header textData="naturAlly" showLogo={true} />
      </View>
      <View style={styles.textContainer}>
        <Text
          style={{ color:GREY_MEDIUM, fontFamily: FONT_FAMILY_NETTO_PRO, opacity: 0.6 }}
        >
          1. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
          porta tincidunt mi, ut bibendum orci. Aliquam porttitor, ex ut mattis
          dictum, libero turpis accumsan orci, nec elementum ipsum tortor at
          arcu Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </Text>
      </View>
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
          colors={[GREY_SHADE_1, GREY_SHADE_2, GREY_SHADE_2, GREY_SHADE_3]}
          style={{
            position: "relative",
            borderTopRightRadius: wp('6%'),
            borderTopLeftRadius: wp('6%'),
            paddingBottom:hp('20%') ,
            position: "absolute",
            bottom: 0,
            width: wp('100%'),
          }}
        >
          <View style={styles.modalInnerContainer}>
            <View style={styles.containerOne}>
              <View style={styles.logoInnerContainer}>
                <Image
                  source={require("../../../assets/images/header_logo_yellow.png")}
                  style={{
                    width: wp('12%'),
                    height: wp('12%'),
                  }}
                />
              </View>
              <View style={styles.logoInnerTextContainer}>
                <Text
                  style={{
                    color: WHITE_DARK,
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
                  color: WHITE_DARK,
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
                    color: GREY_MEDIUM,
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
                    color:YELLOW,
                    fontFamily:FONT_FAMILY_NETTO_PRO,
                  }}
                >
                  4 out of 7 SRRI
                </Text>
              </View>
            </View>

            <View style={styles.containerthree}>
              {data.map((item, index) => (
                <LinearGradient
                  colors={[item.color1, item.color2, item.color3]}
                  style={{
                    width: wp('12%'),
                    borderRadius: BORDER_RADIUS_3,
                    borderWidth: 1,
                    borderColor: BLACK,
                  }}
                >
                  <View key={index}>
                    <Text style={{ color: item.color1, fontSize: FONT_SIZE_EXTRA_SMALL_3 }}>
                      {item.val}
                    </Text>
                  </View>
                </LinearGradient>
              ))}
            </View>
            <View style={styles.textNewContainer}>
              <Text
                style={{
                  fontSize: FONT_SIZE_EXTRA_SMALL,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                  color: GREY_MEDIUM,
                }}
              >
                For investors who seek current income and stability and are less
                concerned about growth.
              </Text>
            </View>
            <View style={styles.DoneBtnContainer}>
              <Button
                backgroundColor={YELLOW}
                btnTitle="DONE"
                navigation={navigation}
                btnTextColor={GREY_EXTRA_DARK_1}
                fontSize={FONT_SIZE_SMALL}
                fontFamily={FONT_FAMILY_NETTO_PRO}
              />
            </View>
          </View>
        </LinearGradient>
      </Modal>
    </View>
  );
}

export default RiskSRRI;
