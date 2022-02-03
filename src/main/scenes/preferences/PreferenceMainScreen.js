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
import { PreferenceItem, PreferenceSearchItem } from "./PreferenceComponents";
import { useSelector, useDispatch } from "react-redux";
import { Icon } from "react-native-elements/dist/icons/Icon";
import { AllPreferenceData } from "./AllPreferenceData";

const DATA = [
  {
    key: "1",
    title: "PreferenceNotification",
    icon: "bell",
    screen: "PreferenceNotification",
  },
  {
    key: "2",
    title: "PreferencePrivacy",
    icon: "user-secret",
    screen: "PreferencePrivacy",
  },
  {
    key: "3",
    title: "PreferenceSecurityNavStack",
    icon: "shield-alt",
    screen: "PreferenceSecurityNavStack",
  },
  {
    key: "4",
    title: "PreferenceAccount",
    icon: "user-alt",
    screen: "PreferenceAccount",
  },
  {
    key: "5",
    title: "PreferenceDesign",
    icon: "swatchbook",
    screen: "PreferenceDesign",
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
    console.log("laoded");
  }, [])
  const searchUser = (text) => {
    console.log(text);

    setSearch(text);
    let filtered = allData.filter((it) =>
      t(it.translation).toLowerCase().includes(text.toLowerCase())
    );

    var arrayToSort = [];
    allData.forEach((it) => {
      var i = [];
      if (
        t(`Preference.Names.${it.translation}`)
          .toLowerCase()
          .includes(text.toLowerCase())
      ) {
        i.push(it) &&
          i.push(t(`Preference.Names.${it.translation}`).toLowerCase().indexOf(text.toLowerCase()));
        arrayToSort.push(i);
      }
    });
   
    gnomeSort(arrayToSort);
    //console.log(arrayToSort);
    var sortedArray = [];
    arrayToSort.forEach((it) => {
      sortedArray.push(it[0]);
    });
   // console.log(sortedArray);
    setFilteredPreference(sortedArray);
  };
  function gnomeSort(arr) {
   // console.log(arr)
    function moveBack(i) {
      for (; i > 0 && arr[i - 1] > arr[i]; i--) {
        var t = arr[i];
        arr[i] = arr[i - 1];
        arr[i - 1] = t;
      }
    }
    for (var i = 1; i < arr.length; i++) {
      if (arr[i - 1] > arr[i]) moveBack(i);
    }
    console.log(arr);
    return arr;
  }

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
    textInput :{
      color: theme.PRIMARY_TEXT_COLOR
    }
    
  });
