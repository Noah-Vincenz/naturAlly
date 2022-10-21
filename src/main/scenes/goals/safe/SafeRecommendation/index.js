import React, { useEffect, useState, useRef } from 'react';
import { Text, View, TouchableOpacity, ScrollView, ActivityIndicator, TextInput } from 'react-native';
import { getAsyncStorage, setAsyncStorage } from 'src/util/StorageHelper';
import { formatAmount } from 'src/util/HelperFunctions';
import { srriEnum } from 'src/scenes/goals/util/GoalsCalculationUtil';
import { TwoButtonChangeRecommendationAlertModalFocus } from 'src/util/AlertModal';
import { PortfolioExplanationModalAlertOK, Srri1_2ExplanationModalAlertOK, Srri3ExplanationModalAlertOK } from '../SafeRecommendationScreenModalAlert';
import { useSelector } from 'react-redux';
import { getStyles } from "./styles";
import { useTranslation } from 'react-i18next';

const getValueTextInputChange = (numberAsText) => {
  let numberWithoutCommas = numberAsText.replaceAll(",", "").replaceAll(".", "");
  return formatAmount(Number(numberWithoutCommas)); // using Number() to remove leading zeros
};

export function SafeRecommendation({ navigation }) {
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
  const [portfolioExplanationModalAlertEnabled, setPortfolioExplanationModalAlertEnabled] = useState(false);
  const [srri1_2ExplanationModalAlertEnabled, setSrri1_2ExplanationModalAlertEnabled] = useState(false);
  const [srri3ExplanationModalAlertEnabled, setSrri3ExplanationModalAlertEnabled] = useState(false);
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme)

  const handleTextInputChange = (newNumberAsText, setNewInvestmentFunction) => {
    setNewInvestmentFunction(newNumberAsText);
  } 

  useEffect(() => {
    getAsyncStorage('srriRecommendations')
    .then((srriRecommendationsFromStorage) => {
      setNewInvestment1(srriRecommendationsFromStorage[srriEnum.ASSETS_SRRI_1_2]);
      setnewInvestment2(srriRecommendationsFromStorage[srriEnum.ASSETS_SRRI_3]);
      setnewInvestment3(srriRecommendationsFromStorage[srriEnum.ASSETS_SRRI_3_7]);
      setLoading(false);
    })
  }, []);

  return (
    <ScrollView 
      contentContainerStyle={{flexGrow: 1}} 
      keyboardShouldPersistTaps='handled'>
      {!isLoading ? <ActivityIndicator size='large' style={styles.activityIndicator}/> : (
        <View style={styles.mainContainer}>
          <Text style={styles.textHeader}>{t("Goals.ourRecommendationHeaderSafe")}</Text>
          <View style={styles.mainView}>
            <View style={styles.savingView}>
              <View style={styles.anlageView}>
                <View style={styles.anlageTitleView}>
                  <Text style={styles.anlageTitleText}>{t("Goals.liquid")}</Text>
                  <Text style={styles.anlageTitleTextSrri}>SRRI 1-2</Text>
                  <TouchableOpacity style={styles.infoButton} onPress={() => {
                    setSrri1_2ExplanationModalAlertEnabled(true);
                  }}>
                    <Text style={styles.infoButtonText}>i</Text>
                  </TouchableOpacity>
                </View>
                <TouchableOpacity style={styles.textInputViewButton} onPress={() => {
                        setTextInputToBeFocused(textInput1);
                        setEditingRecommendationAlertEnabled(true);
                    
                }}>
                  <TextInput style={styles.textInputView}
                    ref={textInput1}
                    pointerEvents="none"
                    keyboardType='numeric'
                    maxLength={8}
                    value={getValueTextInputChange(newInvestment1 ? newInvestment1.toString(): '')}
                    onChangeText={numberAsText => {
                      getAsyncStorage('srriRecommendations')
                      .then(srriRecommendationsFromStorage => {
                        srriRecommendationsFromStorage[srriEnum.ASSETS_SRRI_1_2] = numberAsText;
                        setAsyncStorage('srriRecommendations', srriRecommendationsFromStorage)
                        .then(_ => {
                          handleTextInputChange(numberAsText, setNewInvestment1);
                        })
                      })
                    }}
                  />
                </TouchableOpacity>
              </View>
              <View style={styles.anlageView}>
                <View style={styles.anlageTitleView}>
                  <Text style={styles.anlageTitleText}>{t("Goals.plannable")}</Text>
                  <Text style={styles.anlageTitleTextSrri}>SRRI 3</Text>
                  <TouchableOpacity style={styles.infoButton} onPress={() => {
                    setSrri3ExplanationModalAlertEnabled(true);
                  }}>
                    <Text style={styles.infoButtonText}>i</Text>
                  </TouchableOpacity>
                </View>
                <TouchableOpacity style={styles.textInputViewButton} onPress={() => {
                        setTextInputToBeFocused(textInput2);
                        setEditingRecommendationAlertEnabled(true);
                }}>
                  <TextInput style={styles.textInputView}
                    ref={textInput2}
                    pointerEvents="none"
                    keyboardType='numeric'
                    maxLength={8}
                    value={getValueTextInputChange(newInvestment2 ? newInvestment2.toString() : '')}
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
                </TouchableOpacity>
              </View>
              <Text style={styles.savingText}>{t("Goals.mySecurityInMoneyValues")}</Text>
            </View>
            <View style={styles.srri3_7View}>
              <View style={styles.anlageView}>
                <View style={styles.anlageTitleView}>
                  <Text style={styles.anlageTitleText}>{t("Goals.portfolio")}</Text>
                  <Text style={styles.anlageTitleTextSrri}>SRRI 3-7</Text>
                  <TouchableOpacity style={styles.infoButton} onPress={() => {
                    setPortfolioExplanationModalAlertEnabled(true);
                  }}>
                    <Text style={styles.infoButtonText}>i</Text>
                  </TouchableOpacity>
                </View>
                <TouchableOpacity style={styles.textInputViewButton} onPress={() => {
                        setTextInputToBeFocused(textInput3);
                        setEditingRecommendationAlertEnabled(true);
                }}>
                  <TextInput style={styles.textInputView}
                    ref={textInput3}
                    pointerEvents="none"
                    keyboardType='numeric'
                    maxLength={8}
                    value={getValueTextInputChange(newInvestment3? newInvestment3.toString() : '')}
                    onChan  geText={numberAsText => {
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
                </TouchableOpacity>
              </View>
              <Text style={styles.savingText}>{t("Goals.myOpportunitiesWithProductiveValues")}</Text>
              <Text style={styles.savingText}>+ {t("Goals.personalRiskProfile")}</Text>
              <Text style={styles.savingText}>+ {t("Goals.personalSustainabilityProfile")}</Text>
            </View>
            <View style={styles.viewExplanation}>
              <Text style={styles.textExplanation}>{t("Goals.distributionRecommendation")}</Text>
            </View>
          </View>
          <View style={styles.continueButtonView}>
            <TouchableOpacity style={styles.continueButton} onPress={() => {
              navigation.navigate(t("Goals.Screens.Goals"), {
              });
            }}>
              <Text style={styles.continueButtonText}>{t("done")}</Text>
            </TouchableOpacity>
          </View>
          {editingRecommendationAlertEnabled && (
            <TwoButtonChangeRecommendationAlertModalFocus
              modalAlertEnabled={editingRecommendationAlertEnabled} 
              setModalAlertEnabled={setEditingRecommendationAlertEnabled} 
              focusTextInput={textInputToBeFocused}
            />
          )}
          {srri1_2ExplanationModalAlertEnabled && (
            <Srri1_2ExplanationModalAlertOK
              modalAlertEnabled={srri1_2ExplanationModalAlertEnabled} 
              setModalAlertEnabled={setSrri1_2ExplanationModalAlertEnabled} 
            />
          )}
          {srri3ExplanationModalAlertEnabled && (
            <Srri3ExplanationModalAlertOK
              modalAlertEnabled={srri3ExplanationModalAlertEnabled} 
              setModalAlertEnabled={setSrri3ExplanationModalAlertEnabled} 
            />
          )}
          {portfolioExplanationModalAlertEnabled && (
            <PortfolioExplanationModalAlertOK
              modalAlertEnabled={portfolioExplanationModalAlertEnabled} 
              setModalAlertEnabled={setPortfolioExplanationModalAlertEnabled} 
            />
          )}
        </View>
      )}
    </ScrollView>
  );
}