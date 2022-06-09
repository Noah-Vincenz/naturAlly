import React, { useState } from "react";
import {
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  Image,
  StyleSheet,
  ScrollView,
  EventEmitter,
} from "react-native";
import Button from "../../components/Button";
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
  BORDER_RADIUS_3,
} from "resources/styles/typography";
import {
  WHITE_DARK,
  GREY_MEDIUM,
  YELLOW,
  GREY_EXTRA_DARK_1,
  GREY_NORMAL,
  GREY_EXTRA_DARK,
  DARK_NORMAL,
  BLACK,
  GREY_DARK,
  BLUE,
} from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./style";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import StepIndicator from "react-native-step-indicator";
import Swiper from "react-native-swiper";
import Icon from 'react-native-vector-icons/dist/FontAwesome';

export function QuestAnsr({ navigation }) {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);

  const [currentPage, setCurrentPage] = useState(0);
  const [count, setCount] = useState(0);
  const [select, setSelect] = useState(null);

  
  const PAGES = [
    {
      question: t("Impact.Screens.Question1"),
      answers: [
        { option: t("Impact.Screens.Answer1") },
        { option: t("Impact.Screens.Answer2") },
        { option: t("Impact.Screens.Answer3") },
        { option: t("Impact.Screens.Answer4") },
        { option: t("Impact.Screens.Answer5") },
        { option: t("Impact.Screens.Answer6") },
        { option: t("Impact.Screens.Answer7") },
        { option: t("Impact.Screens.Answer8") },
        { option: t("Impact.Screens.Answer9") },
        { option: t("Impact.Screens.Answer10") },
        { option: t("Impact.Screens.Answer11") },
        { option: t("Impact.Screens.Answer12") },
        { option: t("Impact.Screens.Answer13") },
        { option: t("Impact.Screens.Answer14") },
        { option: t("Impact.Screens.Answer15") },
        { option: t("Impact.Screens.Answer16") },
        { option: t("Impact.Screens.Answer17") },
      ],
    },
    {
      question: t("Impact.Screens.Question2"),
      answers: [
        { option: t("Impact.Screens.Answer18") },
        { option: t("Impact.Screens.Answer19") },
        { option: t("Impact.Screens.Answer20") },
      ],
    },
    {
      question: t("Impact.Screens.Question3"),
      answers: [
        { option: t("Impact.Screens.Answer21") },
        { option: t("Impact.Screens.Answer22") },
        { option: t("Impact.Screens.Answer23") },
        { option: t("Impact.Screens.Answer24") },
        { option: t("Impact.Screens.Answer25") },
        { option: t("Impact.Screens.Answer26") },
        { option: t("Impact.Screens.Answer27") },
        { option: t("Impact.Screens.Answer28") },
        { option: t("Impact.Screens.Answer29") },
        { option: t("Impact.Screens.Answer30") },
        { option: t("Impact.Screens.Answer31") },
        { option: t("Impact.Screens.Answer32") },
        { option: t("Impact.Screens.Answer33") },
        { option: t("Impact.Screens.Answer34") },
        { option: t("Impact.Screens.Answer35") },
        { option: t("Impact.Screens.Answer36") },
        { option: t("Impact.Screens.Answer37") },
        { option: t("Impact.Screens.Answer38") },
        { option: t("Impact.Screens.Answer39") },
        { option: t("Impact.Screens.Answer40") },
        { option: t("Impact.Screens.Answer41") },
        { option: t("Impact.Screens.Answer42") },
        { option: t("Impact.Screens.Answer43") },
        { option: t("Impact.Screens.Answer44") },
        { option: t("Impact.Screens.Answer45") },
        { option: t("Impact.Screens.Answer46") },
        { option: t("Impact.Screens.Answer47") },
        { option: t("Impact.Screens.Answer48") },
      ],
    },
    {
      question: t("Impact.Screens.Question4"),
      answers: [
        { option: t("Impact.Screens.Answer49") },
        { option: t("Impact.Screens.Answer50") },
        { option: t("Impact.Screens.Answer51") },
        { option: t("Impact.Screens.Answer52") },
      ],
    }
  ];


  const secondIndicatorStyles = {
    stepIndicatorSize: 30,
    currentStepIndicatorSize: 40,
    separatorStrokeWidth: 2,
    currentStepStrokeWidth: 3,
    stepStrokeCurrentColor: '#0E0E0E',
    stepStrokeWidth: 3,
    separatorStrokeFinishedWidth: 4,
    stepStrokeFinishedColor: '#0E0E0E',
    stepStrokeUnFinishedColor: '#0E0E0E',
    separatorFinishedColor: theme.PRIMARY_BLUE,
    separatorUnFinishedColor: GREY_DARK,
    stepIndicatorFinishedColor: '#0E0E0E',
    stepIndicatorUnFinishedColor: '#ffffff',
    stepIndicatorCurrentColor: '#0E0E0E',
    stepIndicatorLabelFontSize: 13,
    currentStepIndicatorLabelFontSize: 13,
    stepIndicatorLabelCurrentColor: '#fe7013',
    stepIndicatorLabelFinishedColor: '#ffffff',
    stepIndicatorLabelUnFinishedColor: '#aaaaaa',
    labelColor: '#999999',
    labelSize: 13,
    currentStepLabelColor: '#fe7013',
  };

  const getStepIndicatorIconConfig = () => {
    const iconConfig = {
      name: 'shopping-cart',
      color: stepStatus === 'finished' ? theme.PRIMARY_TEXT_COLOR : theme.ORANGE,
      size: 15,
    };

    return iconConfig;
  };

  const renderStepIndicator = (data) => {
    console.log('dd',data)
    //  <Icon {...getStepIndicatorIconConfig(params)} />
    if (data.stepStatus === "finished") {
      return (
        <Image 
          source={require('resources/img/blue-checked.png')}
          style={{
            width:wp('6%'),
            height:wp('6%'),
            position:'relative',
            //top:1,
            borderRadius:wp('3%')
          }}
        />
      );
    } 
    else if( data.stepStatus === "current" ){
      return (
        <Image 
          source={require('resources/img/done-black.png')}
          style={{
            width:wp('10%'),
            height:wp('10%'),
            position:'relative',
            top:4,
            borderRadius:wp('3%')
          }}
        />
      );
    }
    else {
      return (
        <Image 
          source={require('resources/img/done-black.png')}
          style={{
            width:wp('10%'),
            height:wp('10%'),
            position:'relative',
            marginTop:6,
            borderRadius:wp('5%')
          }}
        />
      );
    }
    
  };
  

  const handleNext = (value) => {
    const acti = select === value ? value : -1;
    setSelect(acti);
    setCurrentPage(currentPage + 1);
    setCount(count+1)
  };

  

  const onStepPress = (position) => {
    setCurrentPage(position);
  };

  const renderViewPagerPage = () => {
    return (
      <View style={styles.cardContainer}>
        {PAGES.map((item, index) => (
          <>
            {count === index ? (
              <>
                <Text style={styles.questionText}>{item.question}</Text>
                <View style={styles.cardInnerContainer}>
                  {item.answers.map((item2, index) => (
                    <View
                      style={[
                        styles.cardInnerContainer1,
                        index === 0 ? { borderTopWidth: 0 } : null,
                      ]}
                    >
                      <TouchableOpacity
                        style={{
                          borderWidth: 1,
                          borderColor: theme.PRIMARY_TEXT_COLOR,
                          width: wp("5%"),
                          height: wp("5%"),
                          borderRadius: wp("2.5%"),
                          justifyContent: "center",
                          marginTop: hp("0.2%"),
                        }}
                      >
                        <View
                          style={{
                            alignSelf: "center",
                            width: wp("3%"),
                            height: wp("3%"),
                            borderRadius: wp("1.5%"),
                            backgroundColor: theme.PRIMARY_TEXT_COLOR,
                          }}
                        >
                          <Text>.</Text>
                        </View>
                      </TouchableOpacity>
                      <View style={{ width: wp("80%") }}>
                        <Text style={styles.answerText}>{item2.option}</Text>
                      </View>
                    </View>
                  ))}
                </View>

                <View
                  style={[
                    styles.buttonContainer,
                    count == 0 ? null : { justifyContent: "space-between" },
                  ]}
                >
                  {!count == 0 ? (
                    <View style={styles.buttonInnerContainer}>
                      <Button
                        backgroundColor={GREY_EXTRA_DARK_1}
                        btnTitle="BACK"
                        navigation={navigation}
                        onPressData={()=>setCurrentPage(currentPage+1)}
                        btnTextColor={theme.PRIMARY_TEXT_COLOR}
                        fontSize={FONT_SIZE_SMALL}
                        fontFamily={FONT_FAMILY_NETTO_PRO}
                      />
                    </View>
                  ) : null}
                  <View style={styles.buttonInnerContainer}>
                    <Button
                      backgroundColor={BLUE}
                      btnTitle={ count === 3 ? "SUBMIT" : "NEXT" }
                      navigation={navigation}
                      onPressData={ count === 3 ? () => navigation.navigate('Profile', { profileCount: 4 }) : () => handleNext(index) }
                      btnTextColor={theme.PRIMARY_TEXT_COLOR}
                      fontSize={FONT_SIZE_SMALL}
                      fontFamily={FONT_FAMILY_NETTO_PRO}
                    />
                  </View>
                </View>
              </>
            ) : null}
          </>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileTextConatiner}>
        <Text style={styles.profileText}>{t("Impact.Screens.SustainabilityProfileText")}</Text>
      </View>
      <View style={styles.stepIndicator}>
        <StepIndicator
          stepCount={4}
          customStyles={secondIndicatorStyles}
          currentPosition={currentPage}
          onPress={onStepPress}
          renderStepIndicator={renderStepIndicator}
        />
      </View>
      <ScrollView style={{ paddingBottom: hp("10%") }}>
        {renderViewPagerPage()}
      </ScrollView>
    </View>
  );
}

