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
import { useSelector,useDispatch } from 'react-redux';
import { Icon } from "react-native-elements/dist/icons/Icon";

const DATA = [
  {
    key: "1",
    title: "Notification",
    icon: "bell",
    screen:"PreferenceNotification"
  },
  {
    key: "2",
    title: "Privacy",
    icon: "user-secret",
    screen:"PreferencePrivacy"
  },
  {
    key: "3",
    title: "Security",
    icon: "shield-alt",
    screen:"PreferenceSecurity"
  },
  {
    key: "4",
    title: "Account",
    icon: "user-alt",
    screen:"PreferenceAccount"
  },
  {
    key: "5",
    title: "Design",
    icon: "swatchbook",
    screen: "PreferenceDesign"
  },
];

export function PreferenceMainScreen({ navigation }) {
  const [message, setMessage] = useState("");
  const { t } = useTranslation();
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme)
  return (
    <View style={styles.container}>
      <View style={styles.searchView}>
        <Icon style={styles.icon} size={20} type={"font-awesome-5"} name={"search"} solid={true} color={theme.PRIMARY_TEXT_COLOR}/>
        <TextInput placeholder={t("Preference.Main.Search")} placeholderTextColor={theme.TERTIARY_TEXT_COLOR} />
      </View>
      <View>
        <FlatList
          data={DATA}
          renderItem={({ item }) => (
            <PreferenceItem
              item={item}
              onPress={() => 
                navigation.navigate(item.screen)
              }
            />
          )}
        />
      </View>
    </View>
  );
}

const getStyles=(theme) => StyleSheet.create({
  container: {
    paddingHorizontal: "5%",
    
  },
  searchView:{
    borderBottomColor: theme.PRIMARY_BORDER_COLOR,
    borderBottomWidth:1,
    flexDirection: "row",
    alignItems: "center",
  },
  icon:{
    marginRight:"5%"
  }
});
