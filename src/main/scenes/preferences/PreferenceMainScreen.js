import React, { useState, useEffect } from "react";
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
  GREEN_FINANCES,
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
import { PreferenceItem, PreferenceSearchItem } from "./PreferenceComponents";
import { useSelector, useDispatch } from "react-redux";
import { Icon } from "react-native-elements/dist/icons/Icon";
import { AllPreferenceData } from "./AllPreferenceData";

/*
Preference scenes are not final -> mostly just demo -> Perference strukture will be planed out later
*/
const DATA = [
  {
    key: "1",
    title: "PreferenceNotificationTest",
    icon: "bell",
    screen: "PreferenceNotificationTest",
    translation: "Notification",
  },
  {
    key: "2",
    title: "PreferencePrivacyTest",
    icon: "user-secret",
    screen: "PreferencePrivacyTest",
    translation: "Privacy",
  },
  {
    key: "3",
    title: "PreferenceSecurityTestNavStack",
    icon: "shield-alt",
    screen: "PreferenceSecurityTestNavStack",
    translation: "Security",
  },
  {
    key: "4",
    title: "PreferenceProfile",
    icon: "user-alt",
    screen: "PreferenceProfile",
    translation: "Profile",
  },
  {
    key: "5",
    title: "PreferenceDesignTest",
    icon: "swatchbook",
    screen: "PreferenceDesignTest",
    translation: "Design",
  },
];

export function PreferenceMainScreen({ navigation }) {
  const [message, setMessage] = useState("");
  const { t } = useTranslation();
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const [search, setSearch] = useState("");
  const [allData, setAllData] = useState(AllPreferenceData);
  const [filteredPreference, setFilteredPreference] =
    useState(AllPreferenceData);
  useEffect(() => {
    console.log("loaded");
  }, []);
  const searchUser = (text) => {
    console.log(text);

    setSearch(text);

    var arrayToSort = [];
    allData.forEach((it) => {
      var itemPositionTuple = [];
      if (
        t(`Preference.Names.${it.translation}`)
          .toLowerCase()
          .includes(text.toLowerCase())
      ) {
        itemPositionTuple.push(it) &&
          itemPositionTuple.push(
            t(`Preference.Names.${it.translation}`)
              .toLowerCase()
              .indexOf(text.toLowerCase())
          );
        arrayToSort.push(itemPositionTuple);
      }
    });

    arrayToSort.sort(function (a, b) {
      return a[1] - b[1];
    });
    console.log(arrayToSort);
    var sortedArray = [];
    arrayToSort.forEach((it) => {
      sortedArray.push(it[0]);
    });
    // console.log(sortedArray);
    setFilteredPreference(sortedArray);
  };

  const navigateToScreen = (item) => {
    item.parent === null
      ? navigation.push(item.pageName)
      : navigation.navigate(item.parent, { screen: item.pageName });
  };
  return (
    <View style={styles.container}>
      <View style={styles.searchView}>
        <Icon
          style={styles.icon}
          size={20}
          type={"font-awesome-5"}
          name={"search"}
          solid={true}
          color={theme.PRIMARY_TEXT_COLOR}
        />
        <TextInput
          style={styles.textInput}
          placeholder={t("Preference.Main.Search")}
          placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
          value={search}
          onChangeText={(text) => searchUser(text)}
        />
      </View>
      {search === "" ? (
        <View>
          <FlatList
            data={DATA}
            renderItem={({ item }) => (
              <PreferenceItem
                item={item}
                onPress={() => navigation.push(item.screen)}
              />
            )}
          />
        </View>
      ) : (
        <View>
          <FlatList
            data={filteredPreference}
            renderItem={({ item }) => (
              <PreferenceSearchItem
                item={item}
                onPress={() => navigateToScreen(item)}
              />
            )}
          />
        </View>
      )}
    </View>
  );
}

const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: "5%",
    },
    searchView: {
      borderBottomColor: theme.PRIMARY_BORDER_COLOR,
      borderBottomWidth: 1,
      flexDirection: "row",
      alignItems: "center",
    },
    icon: {
      marginRight: "5%",
    },
    textInput: {
      color: theme.PRIMARY_TEXT_COLOR,
    },
  });
