import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useTranslation } from "react-i18next";
import i18n from "../../../util/i18n.config";
import { Icon } from "react-native-elements/dist/icons/Icon";

const LANGUAGE = [
  {
    
    key:"DE",
    language: "de_DE",
    selected: false,
  },
  {
    
    key:"EN",
    language: "en_US",
    selected: false,
  },
];

export const PreferenceAccount = () => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };
  const [language, updateLanguage] = useState(LANGUAGE);
  const onLanguageClick = (item) => {
    let updatedState = language.map((it) =>
      it.key === item.key
        ? { ...it, selected: true }
        : { ...it, selected: false }
    );
    updateLanguage(updatedState);
    changeLanguage(item.language)
  };
  const onLoad =()=>{
    let updatedState = language.map((it) =>
      it.key === t("Language")
        ? { ...it, selected: true }
        : { ...it, selected: false }
    );
    updateLanguage(updatedState);
  }
  useEffect(() => {
    onLoad()

  }, [])
  

  return(
      <View>
          {language.map((item)=>(
              <TouchableOpacity
              style={styles.button}
              onPress={() => {
                onLanguageClick(item)
              }}
              key={item.key}
            >
              <Text style={styles.text}>{t(`Preference.Language.${item.key}`)}</Text>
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
  )
 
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
