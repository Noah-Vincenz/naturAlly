import React, { useState, useRef, useEffect } from "react";
import {
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  WHITE_DARK,
  GREY_MEDIUM,
  GREY_DARK,
  PINK,
  GREY_MEDIUM_1,
} from "resources/styles/colours";
import {
  BORDER_RADIUS_2,
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_EXTRA_SMALL_3,
} from "resources/styles/typography";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import Button from "../../../components/Button";
import { getAsyncStorage, setAsyncStorage } from 'src/util/StorageHelper';
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./styles";
import { formatAmount } from 'src/util/HelperFunctions';
import { srriEnum } from 'src/scenes/goals/util/GoalsCalculationUtil';
import { ChangesModalNew } from "../../util/GoalsScreenModalAlert";
import { TwoButtonChangeRecommendationAlertModalFocus } from 'src/util/AlertModal';
import { PortfolioExplanationModalAlertOK, Srri1_2ExplanationModalAlertOK, Srri3ExplanationModalAlertOK } from '../SafeRecommendationScreenModalAlert';




export function SafeRecommendation({ navigation }) {
  const [modalVisible, setModalVisible] = useState(false);

  const { t } = useTranslation();
  const [isLoading, setLoading] = useState(true);
  const [newInvestment1, setNewInvestment1] = useState(null); // TODO: get from DB
  const [newInvestment2, setnewInvestment2] = useState(null); // TODO: get from DB
  const [newInvestment3, setnewInvestment3] = useState(null); // TODO: get from DB
  const [editingRecommendationAlertEnabled, setEditingRecommendationAlertEnabled] = useState(false);
  const [textInputToBeFocused, setTextInputToBeFocused] = useState(null);
  const textInput1 = useRef(null);
  const textInput2 = useRef(null);
  const textInput3 = useRef(null);
  const textInput4 = useRef(null);
  const [changesModalAlertEnabled, setChangesModalAlertEnabled] = useState(false);
  const [changesModalAlertNextScreen, setChangesModalAlertNextScreen] = useState(null);
  const [portfolioExplanationModalAlertEnabled, setPortfolioExplanationModalAlertEnabled] = useState(false);
  const [srri1_2ExplanationModalAlertEnabled, setSrri1_2ExplanationModalAlertEnabled] = useState(false);
  const [srri3ExplanationModalAlertEnabled, setSrri3ExplanationModalAlertEnabled] = useState(false);
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme)

  const [number,setNumber] = useState(null)

  const handleTextInputChange = (newNumberAsText, setNewInvestmentFunction) => {
    setNewInvestmentFunction(newNumberAsText);
  } 

  // const getValueTextInputChange = (numberAsText) => {
  //   console.log("nummmmm",numberAsText)
  //   if(numberAsText){
  //       let numberWithoutCommas = numberAsText.replaceAll(",", "");
  //       return formatAmount(Number(numberWithoutCommas)); // using Number() to remove leading zeros
  //   }
  //  };
  
  const getValueComma = (numberAsText) => {
    if(numberAsText){
       return numberAsText.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        //return formatAmount(Number(numberWithoutCommas)); // using Number() to remove leading zeros
    }
   };

  const getValueTextInputChange = (numberAsText) => {
    console.log("nummmmm",numberAsText)
        let numberWithoutCommas = numberAsText.replaceAll(",", "");
        return formatAmount(Number(numberWithoutCommas)); // using Number() to remove leading zeros
        
   };



  useEffect(() => {
    getAsyncStorage('srriRecommendations')
    .then((srriRecommendationsFromStorage) => {
      setNewInvestment1(srriRecommendationsFromStorage.ASSETS_SRRI_1_2.toString());
      setnewInvestment2(srriRecommendationsFromStorage.ASSETS_SRRI_3.toString());
      setnewInvestment3(srriRecommendationsFromStorage.ASSETS_SRRI_3_7.toString());
      setLoading(false);
    })
  }, []);

  return (
   <View> 
    {/* <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.modelInnerContainer}>
          <View style={{ width: wp("90%"), alignSelf: "center" }}>
            <Text style={{color:theme.PRIMARY_TEXT_COLOR,marginTop:hp('2%')}}>
              Attention, you are about to change your collateral recommended by
              us to determine the distribution of the investments yourself. This
              is possible but contrary to our recommendation and you may
              jeopardise your financial security.
            </Text>
          </View>
          <View style={styles.modelbuttonContainer}>
            <View style={{ width: wp("43%") }}>
              <Button
                backgroundColor={PINK}
                btnTitle="NO"
                navigation={navigation}
                onPressData={() => setModalVisible(true)}
                btnTextColor={theme.PRIMARY_TEXT_COLOR}
                fontSize={FONT_SIZE_SMALL}
                fontFamily={FONT_FAMILY_NETTO_PRO}
              />
            </View>
            <View style={{ width: wp("43%") }}>
              <Button
                backgroundColor={GREY_DARK}
                btnTitle="OK"
                navigation={navigation}
                onPressData={() => navigation.navigate(t("Goals.Screens.Goals"))}
                btnTextColor={theme.PRIMARY_TEXT_COLOR}
                fontSize={FONT_SIZE_SMALL}
                fontFamily={FONT_FAMILY_NETTO_PRO}
              />
            </View>
          </View>
        </View>
      </Modal> */}

      <ScrollView style={{ marginBottom: hp("10%"), marginTop: hp("1%") }}>
        <View style={[styles.headingTextContainer, { marginTop: hp("3%") }]}>
          <Text style={styles.headingText}>My savings plans</Text>
        </View>
        <View style={styles.cardContainer}>
          <View style={styles.cardRow1}>
            <View style={{ width: wp("55%") }}>
              <Text
                style={{
                  color: theme.PRIMARY_TEXT_COLOR,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                  marginTop:hp('1.5%')
                }}
              >
                Liquid assets{" "}
                <Text
                  style={{
                    fontSize: FONT_SIZE_EXTRA_SMALL_3,
                    color: theme.SECONDARY_TEXT_COLOR,
                  }}
                >
                  (SRRI 1-2)
                </Text>
              </Text>
            </View>
            <View
              style={{
                width: wp("25%"),
                borderBottomWidth: 1,
                borderColor: theme.TERTIARY_TEXT_COLOR,
                height:hp('5%'),
              }}
            >
              <TextInput 
                ref={textInput1}
                pointerEvents="none"
                keyboardType='numeric'
                style={{
                  paddingBottom:1,
                  color:theme.PRIMARY_TEXT_COLOR,
                  fontWeight:'bold',
                  textAlign:'right',
                  color:PINK
                }}
                maxLength={8}
                //value={getValueTextInputChange(newInvestment1)}
                //value={newInvestment1}
                value={getValueComma(newInvestment1)}
                onChangeText={numberAsText => {
                  getAsyncStorage('srriRecommendations')
                  .then(srriRecommendationsFromStorage => {
                    console.log("srriRecommendationsFromStorage",srriRecommendationsFromStorage)
                    srriRecommendationsFromStorage[srriEnum.ASSETS_SRRI_1_2] = numberAsText;
                    setAsyncStorage('srriRecommendations', srriRecommendationsFromStorage)
                    .then(_ => {
                      handleTextInputChange(numberAsText, setNewInvestment1);
                    })
                  })
                }}
              />
            </View>
          </View>

          <View style={[styles.cardRow1, { marginTop: hp("1.5%"),paddingBottom:hp('1.2%') }]}>
            <View style={{ width: wp("55%") }}>
              <Text
                style={{
                  color: theme.PRIMARY_TEXT_COLOR,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                  marginTop:hp('2.5%')
                }}
              >
                Plannable{" "}
                <Text
                  style={{
                    fontSize: FONT_SIZE_EXTRA_SMALL_3,
                    color: theme.SECONDARY_TEXT_COLOR,
                  }}
                >
                  (SRRI 1-2)
                </Text>
              </Text>
            </View>
            <View
              style={{
                width: wp("25%"),
                borderBottomWidth: 1,
                borderColor: theme.TERTIARY_TEXT_COLOR,
                height:hp('5%'),
              }}
            >
              <TextInput 
                ref={textInput2}
                pointerEvents="none"
                keyboardType='numeric'
                style={{
                  paddingBottom:1,
                  color:theme.PRIMARY_TEXT_COLOR,
                  fontWeight:'bold',
                  textAlign:'right',
                  color:PINK
                }}
                maxLength={8}
                //value={getValueTextInputChange(newInvestment2)}
                //value={newInvestment2}
                value={getValueComma(newInvestment2)}
                    onChangeText={numberAsText => {
                      getAsyncStorage('srriRecommendations')
                      .then(srriRecommendationsFromStorage => {
                        srriRecommendationsFromStorage[srriEnum.ASSETS_SRRI_3] = numberAsText;
                        setAsyncStorage('srriRecommendations', srriRecommendationsFromStorage)
                        .then(_ => {
                          handleTextInputChange(numberAsText, setnewInvestment2);
                        })
                      })
                    }}
              />
            </View>
          </View>
        </View>
        <View style={styles.middleTextContainer}>
          <Text
            style={{
              color: theme.PRIMARY_TEXT_COLOR,
            }}
          >
            My <Text style={{ color: PINK }}>security</Text> in MONEY VALUES
          </Text>
        </View>
        <View style={[styles.cardContainer,{paddingBottom:hp('4.2%')}]}>
          <View style={[styles.cardRow1]}>
            <View style={{ width: wp("55%") }}>
              <Text
                style={{
                  color: theme.PRIMARY_TEXT_COLOR,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                  marginTop:hp('1.5%')
                }}
              >
                DEPOT SRRI{" "}
                <Text
                  style={{
                    fontSize: FONT_SIZE_EXTRA_SMALL_3,
                    color: theme.SECONDARY_TEXT_COLOR,
                  }}
                >
                  (SRRI 3-7)
                </Text>
              </Text>
            </View>
            <View
              style={{
                width: wp("25%"),
                borderBottomWidth: 1,
                borderColor: theme.TERTIARY_TEXT_COLOR,
                height:hp('5%'),
              }}
            >
           
              <TextInput 
                ref={textInput3}
                pointerEvents="none"
                keyboardType='numeric'
                style={{
                  paddingBottom:1,
                  color:theme.PRIMARY_TEXT_COLOR,
                  fontWeight:'bold',
                  textAlign:'right',
                  color:PINK
                }}
                maxLength={8}
                  //value={getValueTextInputChange(newInvestment3)}
                  //value={newInvestment3}
                  value={getValueComma(newInvestment3)}
                    onChangeText={numberAsText => {
                      getAsyncStorage('srriRecommendations')
                      .then(srriRecommendationsFromStorage => {
                        srriRecommendationsFromStorage[srriEnum.ASSETS_SRRI_3_7] = numberAsText;
                        setAsyncStorage('srriRecommendations', srriRecommendationsFromStorage)
                        .then(_ => {
                          handleTextInputChange(numberAsText, setnewInvestment3);
                        })
                      })
                    }}
              />
            </View>
          </View>
        
        

        </View>
        <View style={styles.middleTextContainer}>
          <Text
            style={{
              color: theme.PRIMARY_TEXT_COLOR,
            }}
          >
            My opportunities with PRODUKTIVWERTEN
          </Text>
        </View>
        <View style={styles.buttonContainer}>
          <Button
            backgroundColor={PINK}
            btnTitle="DONE"
            navigation={navigation}
            // onPressData={() => setModalVisible(true)}
            //onPressData={() => navigation.navigate(t("Goals.Screens.Goals"))}
            onPressData={() => {
              setChangesModalAlertNextScreen(t("Goals.Screens.Goals"))
              setChangesModalAlertEnabled(true)
            }}
            btnTextColor={theme.PRIMARY_TEXT_COLOR}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
          />
        </View>
        <View style={styles.bottomParagraphContainer}>
          <Text
            style={{
              color: theme.PRIMARY_TEXT_COLOR,
              opacity: 0.4,
              fontSize: FONT_SIZE_EXTRA_SMALL,
              fontFamily: FONT_FAMILY_NETTO_PRO,
            }}
          >
            This is a recommendation for the distribution of you monetary values
            & productive assets. If you wish, we can offer you a coach and
            detailed wealth planning.
          </Text>
        </View>
      </ScrollView>

      {changesModalAlertEnabled && (
            <ChangesModalNew
              navigation={navigation} 
              textData="Attention, you are about to change your recommended securities and determine the distribution of the investments yourself. This is possible but contrary to our recommendation and you may jeopardise your financial security."
              modalAlertEnabled={changesModalAlertEnabled} 
              setModalAlertEnabled={setChangesModalAlertEnabled} 
              modalAlertNextScreen={changesModalAlertNextScreen}
            />
          )}
    </View>
  );
}