import React, { useState } from "react";
import {
  SafeAreaView,
  Text,
  Image,
  View,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { styles } from "./style";
import Header from "../../../components/Header";
import SmallCard from "../../../components/SmallCard";
import Button from "../../../components/Button";

const data = [
  { val: 1, color1: "#fff34e", color2: "#fff133", color3: "#fff01a" },
  { val: 2, color1: "#fff34e", color2: "#fff133", color3: "#fff01a" },
  { val: 3, color1: "#fff34e", color2: "#fff133", color3: "#fff01a" },
  { val: 4, color1: "#fff34e", color2: "#fff133", color3: "#fff01a" },
  { val: 5, color1: "#333333", color2: "#252525", color3: "#1a1a1a" },
  { val: 6, color1: "#333333", color2: "#252525", color3: "#1a1a1a" },
  { val: 7, color1: "#333333", color2: "#252525", color3: "#1a1a1a" },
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
          style={{ color: "#C4C4C4", fontFamily: "nettoPro", opacity: 0.6 }}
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
          colors={["#343333", "#272626", "#272626", "#1a1919"]}
          style={{
            position: "relative",
            borderTopRightRadius: 30,
            borderTopLeftRadius: 30,
            paddingBottom: 200,
            position: "absolute",
            bottom: 0,
            width: "100%",
          }}
        >
          <View style={styles.modalInnerContainer}>
            <View style={styles.containerOne}>
              <View style={styles.logoInnerContainer}>
                <Image
                  source={require("../../../assets/images/headerLogoYellow.png")}
                  style={{
                    width: 46,
                    height: 46,
                  }}
                />
              </View>
              <View style={styles.logoInnerTextContainer}>
                <Text
                  style={{
                    color: "white",
                    fontFamily: "nettoPro",
                    fontSize: 16,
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
                  marginLeft: 20,
                  color: "white",
                  fontSize: 16,
                  fontFamily: "nettoPro",
                }}
              >
                Risk Profile
              </Text>
            </View>
            <View style={styles.containertwo}>
              <View>
                <Text
                  style={{
                    marginLeft: 20,
                    fontSize: 14,
                    color: "#C4C4C4",
                    fontFamily: "nettoPro",
                  }}
                >
                  4- Conservative
                </Text>
              </View>
              <View>
                <Text
                  style={{
                    marginRight: 20,
                    fontSize: 14,
                    color: "#FFF34E",
                    fontFamily: "nettoPro",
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
                    width: "12%",
                    borderRadius: 20,
                    borderWidth: 1,
                    borderColor: 'black'
                  }}
                >
                  <View style={[styles.innerContainerthree]} key={index}>
                    <Text style={{ color: item.color1, fontSize: 10 }}>
                      {item.val}
                    </Text>
                  </View>
                </LinearGradient>
              ))}
            </View>
            <View style={styles.textNewContainer}>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "nettoPro",
                  color: "#C4C4C4",
                }}
              >
                For investors who seek current income and stability and are less
                concerned about growth.
              </Text>
            </View>
            <View style={styles.DoneBtnContainer}>
              <Button
                backgroundColor="#FFF34E"
                btnTitle="DONE"
                navigation={navigation}
                btnTextColor="#272727"
                fontSize={16}
                fontFamily="nettoPro"
              />
            </View>
          </View>
        </LinearGradient>
      </Modal>
    </View>
  );
}

export default RiskSRRI;
