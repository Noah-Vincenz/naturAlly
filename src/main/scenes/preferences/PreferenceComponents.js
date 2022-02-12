import React from "react";
import { Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { Icon } from "react-native-elements";
import { DARK_BACKGROUND } from "../../resources/styles/colours";
import { useSelector, useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";

export const PreferenceItem = ({ item, onPress }) => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();
  return (
    <View style={styles.itemContainer}>
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Icon
          style={styles.icon}
          name={item.icon}
          size={20}
          type={"font-awesome-5"}
          solid={true}
          color={theme.PRIMARY_TEXT_COLOR}
        />
        <Text style={styles.text}>{t(`Preference.Names.${item.translation}`)}</Text>
      </TouchableOpacity>
    </View>
  );
};

export const PreferenceSearchItem = ({ item, onPress }) => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();

  return (
    <View style={styles.itemContainer}>
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.text}>
          {t(`Preference.Names.${item.translation}`)}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const getStyles = (theme) =>
  StyleSheet.create({
    button: {
      backgroundColor: theme.PRIMARY_BACKGROUND_COLOR,
      paddingVertical: "2%",
      flexDirection: "row",
      alignItems: "center",
    },
    icon: {
      marginRight: "5%",
    },
    text: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: 15
    },
    itemContainer:{
      marginTop: "2%"
    }
  });
