import React, { useState } from "react";
import {
  SafeAreaView,
  Text,
  Image,
  View,
  TouchableOpacity,
  ScrollView,
  Platform,
} from "react-native";
import Inputfield from "../components/Inputfield";
import { FONT_SIZE_SMALL } from "resources/styles/typography";
import { BLACK } from "resources/styles/colours";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import CalendarPicker from "react-native-calendar-picker";
import Toast, { DURATION } from "react-native-easy-toast";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import moment from "moment";
import { getStyles } from "./style";
import Button from "../components/Button";

export const ColorSelection = ({ navigation }) => {
  const iconData = [
    {
      tick_image_active: require("resources/img/tick_orange_active.png"),
      tick_image_inactive: require("resources/img/orange_inactive.png"),
    },
    {
      tick_image_active: require("resources/img/tick_green_active.png"),
      tick_image_inactive: require("resources/img/green_inactive.png"),
    },
    {
      tick_image_active: require("resources/img/tick_yellow_active.png"),
      tick_image_inactive: require("resources/img/yellow_inactive.png"),
    },
    {
      tick_image_active: require("resources/img/tick_blue_active.png"),
      tick_image_inactive: require("resources/img/blue_inactive.png"),
    },
    {
      tick_image_active: require("resources/img/tick_pink_active.png"),
      tick_image_inactive: require("resources/img/pink_inactive.png"),
    },
  ];
  const [select, setSelect] = useState(0);
  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [showCalender, setShowCalender] = useState(false);
  const [dateTextColor, setDateTextColor] = useState(false);
  const [iconColor, setIconColor] = useState(false);
  const [postCode, setPostCode] = useState("");

  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);

  const onDateChange = (date) => {
    const formattedDate = moment(date).format("DD/MM/YYYY");
    setSelectedStartDate(formattedDate);
    setShowCalender(false);
  };

  const handleSubmit = () => {
    if(!selectedStartDate){
      blanktoast.show("Please select Date of birth", 1000);
      return false;
    } else if (postCode === "") {
      blanktoast.show("Post code can't be empty", 1000);
      return false;
    } else {
       navigation.navigate("Main Tabs")
    }
  };

  const handlePressCalender = () => {
    setShowCalender(true);
    setDateTextColor(true);
    setIconColor(true);
  };

  const handleColorPress = (val) => {
    const active = select === val ? -1 : val;
    setSelect(active);
  };

  const startDate = selectedStartDate ? selectedStartDate.toString() : "";
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView>
        <View style={styles.logoImageContainer}>
          {theme.mode === "Dark" ? (
            <Image
              source={require("resources/img/naturAlly-logo-dark.png")}
              style={styles.imageLogo}
            />
          ) : (
            <Image
              source={require("resources/img/naturAlly-logo-light.png")}
              style={styles.imageLogo}
            />
          )}
        </View>
        <View style={styles.calenderInputContainer}>
          <TouchableOpacity
            onPress={handlePressCalender}
            style={[
              styles.calenderInputContainer1,
              dateTextColor
                ? { borderColor: theme.ORANGE }
                : { borderColor: theme.PRIMARY_BORDER_COLOR },
            ]}
          >
            <View style={{ justifyContent: "center" }}>
              <Text
                style={{
                  color: dateTextColor
                    ? theme.ORANGE
                    : theme.PRIMARY_BORDER_COLOR,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                  fontSize: FONT_SIZE_SMALL,
                }}
              >
                {selectedStartDate
                  ? selectedStartDate
                  : t("ColorSelection.DobPlaceholder")}
              </Text>
            </View>
            <View
              style={{
                justifyContent: "center",
                paddingBottom: Platform.OS === "ios" ? hp("0.5%") : 0,
              }}
            >
              <Image
                source={
                  iconColor
                    ? require("resources/img/date_active.png")
                    : require("resources/img/date_inactive.png")
                }
                style={{
                  width: wp("6%"),
                  height: wp("6%"),
                }}
              />
            </View>
          </TouchableOpacity>
        </View>
        {showCalender ? (
          <View style={styles.calenderContainer}>
            <CalendarPicker
              onDateChange={onDateChange}
              textStyle={{
                color: theme.PRIMARY_TEXT_COLOR,
              }}
              previousComponent={
                <Image
                  source={require("resources/img/left-arrow.png")}
                  style={{
                    width: 28,
                    height: 28,
                    marginLeft: wp("10%"),
                  }}
                />
              }
              nextComponent={
                <Image
                  source={require("resources/img/right-arrow.png")}
                  style={{
                    width: 28,
                    height: 28,
                    marginRight: wp("10%"),
                  }}
                />
              }
            />
          </View>
        ) : null}
        <View style={styles.inputParagraphContainer}>
          <Text style={styles.inputParagraphText}>
            {t("ColorSelection.DobParagraph")}
          </Text>
        </View>
        <View style={styles.postcodeInputContainer}>
          <Inputfield
            style={styles.inputStyle}
            placeholderTextColor={theme.PRIMARY_BORDER_COLOR}
            placeholder={t("ColorSelection.PostcodePlaceholder")}
            value={postCode}
            onChangeText={(val) => setPostCode(val)}
            onFocusdata={(val) => console.log(val)}
            activeIcon={require("resources/img/postcode-active.png")}
            inActiveIcon={require("resources/img/postcode-inactive.png")}
          />
        </View>
        <View>
          <View style={styles.ColorSelectionContainer}>
            <Text style={styles.ColorSelectionText}>
              {t("ColorSelection.ColorSelectionHeading")}
            </Text>
          </View>
          <View style={styles.ColorSelectionParagraphContainer}>
            <Text style={styles.ColorSelectionParagraphText}>
              {t("ColorSelection.ColorSelectionParagraph")}
            </Text>
          </View>
          <View style={styles.colorContainer}>
            {iconData.map((item, index) => (
              <TouchableOpacity
                style={styles.colorImageContainer}
                onPress={() => handleColorPress(index)}
              >
                {select === index ? (
                  <Image
                    source={item.tick_image_active}
                    style={styles.colorImage}
                  />
                ) : (
                  <Image
                    source={item.tick_image_inactive}
                    style={styles.colorImage}
                  />
                )}
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.buttonContainer}>
            <Button
              backgroundColor={theme.ORANGE}
              btnTitle={t("ColorSelection.SubmitBTN")}
              navigation={navigation}
              onPressData={() => handleSubmit()}
              btnTextColor={theme.PRIMARY_TEXT_COLOR}
              fontSize={FONT_SIZE_SMALL}
              fontFamily={FONT_FAMILY_NETTO_PRO}
            />
          </View>
        </View>
        <Toast
            position="center"
            ref={(ref) => {
              blanktoast = ref;
            }}
            style={{ backgroundColor: BLACK }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};
