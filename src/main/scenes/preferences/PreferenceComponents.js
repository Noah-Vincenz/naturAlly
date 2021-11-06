import React from "react";
import { Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { Icon } from "react-native-elements";
import { DARK_BACKGROUND } from "../../resources/styles/colours";

export const PreferenceItem = ({ item, onPress }) => {
  return (
    <View>
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Icon name={"key"} size={20} type={"font-awesome"} color={"#fff"} />
        <Text>{item.title}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: DARK_BACKGROUND,
    paddingVertical: "2%",
    flexDirection: "row",
  },
});
