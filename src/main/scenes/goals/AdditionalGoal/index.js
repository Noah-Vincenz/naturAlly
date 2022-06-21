import React, { useState, useEffect, useCallback, useReducer } from "react";
import { Text, View, ScrollView, TouchableOpacity, RefreshControl, Image, Platform } from "react-native";

import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./styles";
import { getAsyncStorage, setAsyncStorage } from 'src/util/StorageHelper';
import Button from "../../components/Button";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { WHITE_DARK, PINK, BLACK, GREY_MEDIUM } from "resources/styles/colours";
import { FONT_SIZE_SMALL,BORDER_RADIUS_1, FONT_SIZE_EXTRA_SMALL } from "resources/styles/typography";
import SpinnerBarCard from "../../components/SpinnerBarCard";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChangesModal, SafeExplanationModalAlertLetsGo, PensionExplanationModalAlertLetsGo, PropertyExplanationModalAlertLetsGo, SafeExplanationModalAlertOK, PropertyExplanationModalAlertOK, PensionExplanationModalAlertOK } from '../util/GoalsScreenModalAlert';
import { goalsReducer, initialState } from '../util/GoalsReducer';
import Inputfield from "../../components/Inputfield";
import moment from "moment";
import CalendarPicker from "react-native-calendar-picker";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";



export function AdditionalGoal({ navigation }) {

  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [showCalender, setShowCalender] = useState(false);
  const [dateTextColor, setDateTextColor] = useState(false);
  const [goalName,setGoalName] = useState("");
  const [iconColor, setIconColor] = useState(false);
  const [goalDate,setGoalDate] = useState("");
  const [goalAmount,setGoalAmount] = useState("");
  const [monthlySavingRate,setMonthlySavingRate] = useState("")
  
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const themeColor = useSelector((state) => state.ThemeReducer.color);

  const { t } = useTranslation();
  const styles = getStyles(theme);
  const [state, dispatch] = useReducer(goalsReducer, initialState);

  const onDateChange = (date) => {
    const formattedDate = moment(date).format("DD/MM/YYYY");
    setSelectedStartDate(formattedDate);
    setShowCalender(false);
  };

  const handlePressCalender = () => {
    setShowCalender(true);
    setDateTextColor(true);
    setIconColor(true);
  };
  
  return (
    <View style={styles.safeArea}>
       <ScrollView>
         <View style={styles.formContainer}>
           <View style={styles.inputFieldContainer}>
              <Inputfield
                style={styles.inputStyle}
                value={goalName}
                onChangeText={(val) => setGoalName(val)}
                labelText={'Goal Name'}
                autoCapitalize="none"
                inputColor={PINK}
              />
           </View>

            <View style={styles.calenderInputContainer}>
          <TouchableOpacity
            onPress={handlePressCalender}
            style={[
              styles.calenderInputContainer1,
              dateTextColor
                ? { borderColor: PINK }
                : { borderColor: theme.PRIMARY_BORDER_COLOR },
            ]}
          >
            <View style={{ justifyContent: "center" }}>
              <Text
                style={{
                  color: dateTextColor
                    ? PINK
                    : theme.PRIMARY_BORDER_COLOR,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                  fontSize: FONT_SIZE_EXTRA_SMALL,
                }}
              >
                {selectedStartDate
                  ? selectedStartDate
                  : "Goal Date"}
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
                    ? require("resources/img/date-active-pink.png")
                    : require("resources/img/date-inactive.png")
                }
                style={{
                  width: wp("6%"),
                  height: wp("6%"),
                }}
              />
            </View>
          </TouchableOpacity>
            </View>
          <View style={{width:wp('90%'),alignSelf:'center',marginTop:hp('1%')}}>
            <Text style={{color:GREY_MEDIUM,opacity:0.6,fontSize:FONT_SIZE_EXTRA_SMALL,fontFamily:FONT_FAMILY_NETTO_PRO}}>Please enter the date when the goal should be reached.</Text>
          </View>
          <View style={{marginTop:hp('2%')}}></View>
          <View style={styles.inputFieldContainer}>
              <Inputfield
                style={styles.inputStyle}
                value={goalAmount}
                onChangeText={(val) => setGoalAmount(val)}
                labelText={'Goal Amount'}
                autoCapitalize="none"
                inputColor={PINK}
              />
           </View>
           <View style={{marginTop:hp('2%')}}></View>
           <View style={styles.inputFieldContainer}>
              <Inputfield
                style={styles.inputStyle}
                value={monthlySavingRate}
                onChangeText={(val) => setMonthlySavingRate(val)}
                labelText={'Monthly Savings Rate'}
                autoCapitalize="none"
                inputColor={PINK}
              />
           </View>
           <View style={{width:wp('90%'),alignSelf:'center',marginTop:hp('1%')}}>
            <Text style={{color:GREY_MEDIUM,opacity:0.6,fontSize:FONT_SIZE_EXTRA_SMALL,fontFamily:FONT_FAMILY_NETTO_PRO}}>= daily savings rate of 1.64€</Text>
          </View>

            {showCalender ? (
          <View style={styles.calenderContainer}>
            <CalendarPicker
              onDateChange={onDateChange}
              textStyle={{
                color: theme.PRIMARY_TEXT_COLOR,
                fontFamily:FONT_FAMILY_NETTO_PRO
              }}
              width={wp('90%')}
              weekdays={['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']}
              previousComponent={
                <Image
                  source={require("resources/img/left-arrow-pink.png")}
                  style={{
                    width: 28,
                    height: 28,
                    marginLeft: wp("10%"),
                  }}
                />
              }
              dayLabelsWrapper={{
                borderTopWidth:0,
                borderBottomWidth:0
              }}
              monthTitleStyle={{
                fontFamily:FONT_FAMILY_NETTO_PRO,
                fontSize:FONT_SIZE_SMALL
              }}
              yearTitleStyle={{
                fontFamily:FONT_FAMILY_NETTO_PRO,
                fontSize:FONT_SIZE_SMALL
              }}
              nextComponent={
                <Image
                  source={require("resources/img/right-arrow-pink.png")}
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

         </View>
         
         <View style={styles.buttonContainer}>
          <Button
            backgroundColor={PINK}
            btnTitle="CREATE GOAL"
            navigation={navigation}
            // onPressData={() => {
            //   navigation.navigate("AdditionalGoal", {
            //   });
            // }}
            btnTextColor={theme.PRIMARY_TEXT_COLOR}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
          />
          </View>

         </ScrollView>
    </View>
  );
}

