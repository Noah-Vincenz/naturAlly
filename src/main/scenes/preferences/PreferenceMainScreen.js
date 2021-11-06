import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Image,
  FlatList,
} from "react-native";
import {
  FONT_WEIGHT_BOLD,
  FONT_SIZE_HEADING,
  FONT_WEIGHT_REGULAR,
  FONT_SIZE_STANDARD,
} from "resources/styles/typography";
import {
  GREEN_TARGETS,
  GREY_LIGHT,
  BLACK,
  WHITE,
  GREY_DARK,
  GREY_MEDIUM,
  GREY_EXTRA_LIGHT,
} from "resources/styles/colours";
import {
  GREEN_DARK,
  GREY_EXTRA_DARK,
  WHITE_DARK,
} from "../../resources/styles/colours";
import { FONT_SIZE_STANDARD_LARGE } from "../../resources/styles/typography";
import { useTranslation } from "react-i18next";
import { PreferenceItem } from "./PreferenceComponents";

const DATA = [
  {
    key: "1",
    title: "Benachrichtigungen",
  },
  {
    key: "2",
    title: "Privatsphäre",
  },
  {
    key: "3",
    title: "Sicherheit",
  },
  {
    key: "4",
    title: "Konto",
  },
  {
    key: "5",
    title: "Design",
  },
];

export function PreferenceMainScreen({ navigation }) {
  const [message, setMessage] = useState("");
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <View>
        <TextInput placeholder={"search"} placeholderTextColor={"#fff"} />
      </View>
      <View>
        <FlatList
          data={DATA}
          renderItem={({ item }) => (
            <PreferenceItem
              item={item}
              onPress={() => {
                console.log("Test");
              }}
            />
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: "5%",
  },
});
