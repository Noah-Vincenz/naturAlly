import React, { useContext } from "react";
import { MyContext } from "../util/Context";
import { StyleSheet, Image, TouchableOpacity, View, Text } from "react-native";
// import IOSIcon from "react-native-vector-icons/Ionicons";
import { StackActions, useNavigation } from "@react-navigation/native";
import { ORANGE_RISK } from "../resources/styles/colours";
import { Icon } from "react-native-elements";
import { useSelector, useDispatch } from "react-redux";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export const LeftHeader = () => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={() => navigation.openDrawer()}
    >
      <Image
        source={require("resources/img/naturAlly-logo-dark.png")}
        style={styles.buttonImg}
      />
    </TouchableOpacity>
  );
};

export const LeftHeaderIcon = (props) => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={() => props.showDrawer ? props.navigation.openDrawer() : console.log("hello")}
    >
      {theme.mode === "Dark" ? (
        <Image
          source={require("resources/img/naturAlly-logo-dark.png")}
          style={styles.buttonImgNew}
        />
      ) : (
        <Image
          source={require("resources/img/naturAlly-logo-light.png")}
          style={styles.buttonImgNew}
        />
      )}
    </TouchableOpacity>
  );
};

export const RightHeader = () => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  return (
    <TouchableOpacity style={styles.button}>
      <Image
        source={require("resources/img/chat-icon-new.png")}
        style={styles.buttonImg}
      />
    </TouchableOpacity>
  );
};

export const LeftHeaderBackOnly = () => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const navigation = useNavigation();
  return (
    <View style={styles.leftContainer}>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.openDrawer()}
      >
        {/* <IOSIcon
        name="ios-menu"
        size={30}
      /> */}
        <Icon
          name="keyboard-arrow-left"
          color={theme.PRIMARY_BUTTON_COLOR}
          size={30}
        />
      </TouchableOpacity>
    </View>
  );
};

export const MiddleHeader = (param) => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  return (
    <View style={styles.header}>
      <Text style={styles.middleHeaderText}>{param.name}</Text>
    </View>
  );
};

export const BackHeader = ({ navigation }) => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const popAction = StackActions.pop(1);
  return (
    <View>
      <TouchableOpacity
        onPress={() => navigation.dispatch(StackActions.push("Main"))}
      >
        <Text>TEST</Text>
      </TouchableOpacity>
    </View>
  );
};

export const LeftHeaderBackIcon = ({ navigation, navigationScreen }) => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  return (
    <TouchableOpacity
      onPress={() => navigationScreen !== undefined ? navigation.navigate(navigationScreen) : navigation.goBack()}
    >
      <Image
        source={require('resources/img/back-icon.png')}
        style={styles.buttonBackIcon}
      />
    </TouchableOpacity>
  )
}

const getStyles = (theme) =>
  StyleSheet.create({
    button: {
      paddingHorizontal: "10%",
      flex: 1,
      resizeMode: "contain",
      backgroundColor: "transparent",
      alignItems: "center",

      justifyContent: "center",
    },
    buttonImg: {
      width: wp("10%"),
      height: wp("10%"),
      marginRight: wp("3.5%")
    },
    buttonImgNew: {
      width: wp("10%"),
      height: wp("10%"),
      marginLeft: wp("2.5%"),
    },
    leftContainer: {
      justifyContent: "center",
    },
    header: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },
    middleHeaderText: {
      color: theme.PRIMARY_TEXT_COLOR,
    },
    buttonBackIcon: {
      width: wp('18%'),//61
      height: wp("12%") //48
    },
  });