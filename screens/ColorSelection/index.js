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
import { styles } from "./style";
import Header from "../../components/Header";
import InputField from "../../components/InputField";
import Button from "../../components/Button";
import {
  BORDER_RADIUS_1,
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
} from "../../resources/styles/typography";
import {
  WHITE_DARK,
  GREY_DARK,
  PRIMARY_ORANGE_DARK,
  GREY_MEDIUM,
} from "../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../resources/styles/fontFamily";
import CalendarPicker from "react-native-calendar-picker";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import moment from "moment";

const ColorSelection = ({ navigation }) => {
  const iconData = [
    {
      tick_image_active: require("../../assets/images/tick_orange_active.png"),
      tick_image_inactive: require("../../assets/images/orange_inactive.png"),
    },
    {
      tick_image_active: require("../../assets/images/tick_green_active.png"),
      tick_image_inactive: require("../../assets/images/green_inactive.png"),
    },
    {
      tick_image_active: require("../../assets/images/tick_yellow_active.png"),
      tick_image_inactive: require("../../assets/images/yellow_inactive.png"),
    },
    {
      tick_image_active: require("../../assets/images/tick_blue_active.png"),
      tick_image_inactive: require("../../assets/images/blue_inactive.png"),
    },
    {
      tick_image_active: require("../../assets/images/tick_pink_active.png"),
      tick_image_inactive: require("../../assets/images/pink_inactive.png"),
    },
  ];
  const [select, setSelect] = useState(0);
  const [dataTime, setDateTime] = useState("");
  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [showCalender, setShowCalender] = useState(false);
  const [dateTextColor, setDateTextColor] = useState(false);
  const [iconColor, setIconColor] = useState(false);
  const [postCode, setPostCode] = useState(false);

  const onDateChange = (date) => {
    const formattedDate = moment(date).format("DD/MM/YYYY");
    setSelectedStartDate(formattedDate);
    setShowCalender(false);
  };

  const handleSubmit = () => {};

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
        <View style={styles.headerContainer}>
          <Header textData="naturAlly" showLogo={true} />
        </View>
        <View style={styles.logoImageContainer}>
          <Image
            source={require("../../assets/images/splash_logo.png")}
            style={styles.imageLogo}
          />
        </View>
        <View style={styles.calenderInputContainer}>
          <TouchableOpacity
            onPress={handlePressCalender}
            style={[
              styles.calenderInputContainer1,
              dateTextColor
                ? { borderColor: PRIMARY_ORANGE_DARK }
                : { borderColor: GREY_DARK },
            ]}
          >
            <View style={{ justifyContent: "center" }}>
              <Text
                style={{
                  color: dateTextColor ? PRIMARY_ORANGE_DARK : GREY_DARK,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                  fontSize: FONT_SIZE_EXTRA_SMALL,
                }}
              >
                {selectedStartDate ? selectedStartDate : "Date of birth"}
              </Text>
            </View>
            <View 
              style={{ 
                justifyContent: "center",
                paddingBottom:Platform.OS === 'ios' ? hp('0.5%') : 0
              }}
            >
              <Image
                source={
                  iconColor
                    ? require("../../assets/images/date_active.png")
                    : require("../../assets/images/date_inactive.png")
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
                color: WHITE_DARK,
              }}
              previousComponent={
                <Image
                  source={require("../../assets/images/Left.png")}
                  style={{
                    width: 28,
                    height: 28,
                    marginLeft: wp("10%"),
                  }}
                />
              }
              nextComponent={
                <Image
                  source={require("../../assets/images/Right.png")}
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
            Please enter your date of birth here, the hour of birth of your
            system.
          </Text>
        </View>
        <View style={styles.postcodeInputContainer}>
          <InputField
            style={styles.inputStyle}
            placeholderTextColor={GREY_DARK}
            placeholder="Postcode"
            value={postCode}
            onChangeText={(val) => setPostCode(val)}
            onFocusdata={(val) => console.log(val)}
            activeIcon={require("../../assets/images/postcode_active.png")}
            inActiveIcon={require("../../assets/images/postcode_inactive.png")}
          />
        </View>
        <View>
          <View style={styles.ColorSelectionContainer}>
            <Text style={styles.ColorSelectionText}>Color selection</Text>
          </View>
          <View style={styles.ColorSelectionParagraphContainer}>
            <Text style={styles.ColorSelectionParagraphText}>
              Please choose your favourite colour here, which will accompany you
              on your journey with finAlly and represent the colour of your
              planet and profile.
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
              backgroundColor={PRIMARY_ORANGE_DARK}
              btnTitle="SUBMIT"
              navigation={navigation}
              onPressData={() => navigation.navigate("DrawerNavigation")}
              btnTextColor={WHITE_DARK}
              fontSize={FONT_SIZE_SMALL}
              fontFamily={FONT_FAMILY_NETTO_PRO}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ColorSelection;
