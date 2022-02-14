import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useTranslation } from "react-i18next";
import i18n from "../../../util/i18n.config";
import { Icon } from "react-native-elements/dist/icons/Icon";

/*
Preference scenes are not final -> mostly just demo -> Perference strukture will be planed out later
*/
const LANGUAGES = [
  {
    key: "DE",
    language: "de_DE",
    selected: false,
  },
  {
    key: "EN",
    language: "en_GB",
    selected: false,
  },
];

export const PreferenceAccountTest = () => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };
  const [languages, updateLanguages] = useState(LANGUAGES);
  const onLanguageClick = (language) => {
    let updatedState = languages.map((it) =>
      it.key === language.key
        ? { ...it, selected: true }
        : { ...it, selected: false }
    );
    updateLanguages(updatedState);
    changeLanguage(language.language);
  };
  const onLoad = () => {
    let updatedState = languages.map((it) =>
      it.key === t("Language")
        ? { ...it, selected: true }
        : { ...it, selected: false }
    );
    updateLanguages(updatedState);
  };
  useEffect(() => {
    onLoad();
  }, []);

  return (
    <View>
      {languages.map((language) => (
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            onLanguageClick(language);
          }}
          key={language.key}
        >
          <Text style={styles.text}>
            {t(`Preference.Language.${language.key}`)}
          </Text>
          {language.selected ? (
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
