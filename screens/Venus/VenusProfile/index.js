import React, { useState } from "react";
import {
  SafeAreaView,
  Text,
  Image,
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { styles } from "./style";
import Header from "../../../components/Header";
import SmallCard from "../../../components/SmallCard";
import Button from "../../../components/Button";

function VenusProfile({ navigation }) {
  return (
    <View style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <Header textData="naturAlly" showLogo={true} />
      </View>
      <View style={styles.smallCardContainer}>
        <SmallCard name="Max Mustermann" designation="Software Engineer" />
      </View>
      <TouchableOpacity
        style={styles.riskProfilecard}
        onPress={() => navigation.navigate("")}
      >
        <View style={styles.riskProfileTextContainer}>
          <Text
            style={{ fontSize: 14, color: "#F7F7F7", fontFamily: "nettoPro" }}
          >
            Risk Profile
          </Text>
        </View>
        <View style={styles.NumberContainer}>
          <Text
            style={{
              color: "yellow",
              fontSize: 12,
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            5
          </Text>
        </View>
      </TouchableOpacity>
      <View style={styles.paragraphTextContainer}>
        <Text
          style={{ color: "#C4C4C4", fontFamily: "nettoPro", opacity: 0.6 }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec porta
          tincidunt mi, ut bibendum orci. Aliquam porttitor, ex ut mattis
          dictum, libero turpis accumsan orci, nec elementum ipsum tortor at
          arcu Lorem ipsum dolor sit amet, consectetur adipiscing elit.{" "}
        </Text>
      </View>
      <View style={styles.AccessbuttonContainer}>
        <Button
          backgroundColor="#FFF34E"
          btnTitle="ASSESS"
          navigation={navigation}
          btnTextColor="#272727"
          fontSize={16}
          fontFamily="nettoPro"
          // onPressData={() => navigation.navigate("DrawerNavigation")}
          //onPressData={handleSubmit}
        />
      </View>
      <View style={styles.completeRiskBtnContainer}>
        <Button
          backgroundColor="#272727"
          btnTitle="Complete Risk Profile"
          navigation={navigation}
          btnTextColor="white"
          fontSize={16}
          fontFamily="nettoPro"
        />
      </View>
    </View>
  );
}

export default VenusProfile;
