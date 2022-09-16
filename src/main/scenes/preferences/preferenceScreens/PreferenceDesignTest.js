import React, { useState, useEffect } from "react";
import { RadioButtonWithText } from "../../../model/RadioButtons";
import { useSelector, useDispatch } from "react-redux";
import { switchTheme } from "../../../state/theme/action-creator";
import { LightTheme, DarkTheme } from "../../../util/theme/Themes";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import { useTranslation } from "react-i18next";
import { Icon } from "react-native-elements/dist/icons/Icon";
import { setAsyncStorage, getAsyncStorage } from "../../../util/StorageHelper";

/*
Preference scenes are not final -> mostly just demo -> Perference strukture will be planed out later
*/
const THEMES = [
  {
    key: "Dark",
    title: "Dark Theme",
    selected: false,
  },

  {
    key: "Light",
    title: "Light Theme",
    selected: false,
  },
];

export const PreferenceDesignTest = () => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const dispatchTheme = useDispatch();
  const styles = getStyles(theme);
  const [themes, setThemes] = useState(THEMES);
  const { t } = useTranslation();

  const onChangeTheme = async (item) => {
    let updatedState = themes.map((it) =>
      it.key === item.key
        ? { ...it, selected: true }
        : { ...it, selected: false }
    );
    setThemes(updatedState);

    if (item.key === "Dark") {
      dispatchTheme(switchTheme(DarkTheme));
      setAsyncStorage("themeMode", "Dark");
    } else if (item.key === "Light") {
      dispatchTheme(switchTheme(LightTheme));
      setAsyncStorage("themeMode", "Light");
    }
    console.log(theme);
  };

  const onLoad = () => {
    let updatedState = themes.map((it) =>
      it.key === theme.mode
        ? { ...it, selected: true }
        : { ...it, selected: false }
    );
    setThemes(updatedState);
  };
  useEffect(() => {
    onLoad();
  }, []);

  return (
    <View>
      {themes.map((item) => (
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            onChangeTheme(item);
          }}
          key={item.key}
        >
          <Text style={styles.text}>{t(`Preference.Design.${item.key}`)}</Text>
          {item.selected ? (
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
      ))}
    </View>
  );
};

const getStyles = (theme) =>
  StyleSheet.create({
    icon: {},
    button: {
      backgroundColor: theme.PRIMARY_BACKGROUND_COLOR,
      marginTop: "5%",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: "5%",
    },
    text: {
      color: theme.PRIMARY_TEXT_COLOR,
    },
  });
