import React, { useState } from "react";
import { RadioButtonWithText } from "../../../model/RadioButtons";
import { useSelector, useDispatch } from "react-redux";
import { switchTheme } from "../../../util/theme/ThemeAction";
import { LightTheme, DarkTheme } from "../../../util/theme/Themes";
import { View, StyleSheet, TouchableOpacity,Text } from "react-native";
import { useTranslation } from "react-i18next";
import { Icon } from "react-native-elements/dist/icons/Icon";
const THEMES = [
  {
    key: "dark",
    title: "Dark Theme",
    seleced: true,
  },

  {
    key: "light",
    title: "Light Theme",
    seleced: false,
  },
];

export const PreferenceDesign = () => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const dispatchTheme = useDispatch();
  const styles = getStyles(theme);
  const [themes, setThemes] = useState(THEMES);
  const { t } = useTranslation();

  const onChangeTheme = (item, list) => {
    let updatedState = list.map((it) =>
      it.key === item.key
        ? { ...it, selected: true }
        : { ...it, selected: false }
    );
    setThemes(updatedState);
    dispatchTheme(
      item.key == "dark" ? switchTheme(DarkTheme) : switchTheme(LightTheme)
    ),
      console.log(theme);
  };

  return (
    <View>
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          dispatchTheme(switchTheme(DarkTheme));
        }}
      >
        <Text style={styles.text}>{t("Preference.Design.Dark")}</Text>
        {theme.mode === "dark" ? (
          <Icon
            style={styles.icon}
            name={"check-circle"}
            size={22}
            type={"font-awesome-5"}
            color={theme.PRIMARY_BUTTON_COLOR}
            solid={true}
          />
        ) : (
          <Icon
            style={styles.icon}
            name={"circle"}
            size={22}
            type={"font-awesome-5"}
            color={theme.PRIMARY_TEXT_COLOR}
            
          />
        )}
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          dispatchTheme(switchTheme(LightTheme));
        }}
      >
        <Text style={styles.text}>{t("Preference.Design.Light")}</Text>
        {theme.mode === "light" ? (
          <Icon
            style={styles.icon}
            name={"check-circle"}
            size={22}
            type={"font-awesome-5"}
            color={theme.PRIMARY_BUTTON_COLOR}
            solid={true}
          />
        ) : (
          <Icon
            style={styles.icon}
            name={"circle"}
            size={22}
            type={"font-awesome-5"}
            color={theme.PRIMARY_TEXT_COLOR}
          />
        )}
      </TouchableOpacity>
    </View>
  );
};

const getStyles = (theme) =>
  StyleSheet.create({
    icon: {},
    button: {
      backgroundColor: theme.PRIMARY_BACKGROUND_COLOR,
      marginTop:"5%",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: "5%"
    },
    text:{
        color: theme.PRIMARY_TEXT_COLOR
    }
  });
