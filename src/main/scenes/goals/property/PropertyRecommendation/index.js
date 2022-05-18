import React, { useEffect, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Dimensions } from "react-native";
import { WHITE_DARK } from 'resources/styles/colours';
import { getAsyncStorage, setAsyncStorage } from 'src/util/StorageHelper';
import { formatAmount } from 'src/util/HelperFunctions';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Slider } from '@miblanchard/react-native-slider';
import { propertyPensionEnum } from 'src/scenes/goals/util/GoalsCalculationUtil';
import { TwoButtonChangeRecommendationAlertModalDateTimePicker, TwoButtonChangeRecommendationAlertModalSlider } from 'src/util/AlertModal';
import { PropertyMeasureExplanationModalAlertOK, PropertyPensionExplanationModalAlertOK, CapitalExplanationModalAlertOK } from '../PropertyRecommendationScreenModalAlert';
import { useSelector } from 'react-redux';
import { getStyles } from "./styles";
import { useTranslation } from 'react-i18next';

const moment = require('moment');

export function PropertyRecommendation({ route, navigation }) {
  const { t } = useTranslation();
  const [isLoading, setLoading] = useState(true);
  // for states
  const [goalDate, setGoalDate] = useState(null); // TODO: get from DB
  const [daysUntilGoal, setDaysUntilGoal] = useState(null); // TODO: get from DB
  const [goalAmount, setGoalAmount] = useState(null); // TODO: get from DB
  const [pensionPrediction, setPensionPrediction] = useState(null); // TODO: get from DB
  const [capitalRequired, setCapitalRequired] = useState(null); // TODO: get from DB
  const [savingsRateDaily, setSavingsRateDaily] = useState(null); // TODO: get from DB
  const [savingsRateMonthly, setSavingsRateMonthly] = useState(null); // TODO: get from DB
  const [editingRecommendationAlertEnabled, setEditingRecommendationAlertEnabled] = useState(false);
  const [editingRecommendationSliderAlertEnabled, setEditingRecommendationSliderAlertEnabled] = useState(false);
  const [dateChangeEventParam, setDateChangeEventParam] = useState(null);
  const [dateChangeSelectedDateParam, setDateChangeSelectedDateParam] = useState(null);
  const [changeAlertAlreadyDisplayed, setChangeAlertAlreadyDisplayed] = useState(false);
  const [scrollOffset, setScrollOffset] = useState(Dimensions.get('screen').height / 4);
  const [sliderOneEnabled, setSliderOneEnabled] = useState(false);
  const [sliderTwoEnabled, setSliderTwoEnabled] = useState(false);
  const [sliderThreeEnabled, setSliderThreeEnabled] = useState(false);
  const [sliderFourEnabled, setSliderFourEnabled] = useState(false);
  const [sliderFiveEnabled, setSliderFiveEnabled] = useState(false);
  const [sliderSixEnabled, setSliderSixEnabled] = useState(false);
  const [propertyPensionExplanationModalAlertEnabled, setPropertyPensionExplanationModalAlertEnabled] = useState(false);
  const [propertyMeasureExplanationModalAlertEnabled, setPropertyMeasureExplanationModalAlertEnabled] = useState(false);
  const [capitalExplanationModalAlertEnabled, setCapitalExplanationModalAlertEnabled] = useState(false);
  const slidersToBeEnabledFunctions = [setSliderOneEnabled, setSliderTwoEnabled, setSliderThreeEnabled, setSliderFourEnabled, setSliderFiveEnabled, setSliderSixEnabled];
  const [maxDaysUntilGoal, setMaxDaysUntilGoal] = useState(0);
  const [maxGoalAmount, setMaxGoalAmount] = useState(0);
  const [maxPensionPrediction, setMaxPensionPrediction] = useState(0);
  const [maxCapitalRequired, setMaxCapitalRequired] = useState(0);
  const [maxSavingsRateDaily, setMaxSavingsRateDaily] = useState(0);
  const [maxSavingsRateMonthly, setMaxSavingsRateMonthly] = useState(0);
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme)

  const onDateChange = (event, selectedDate) => {
    // need to use moment to avoid timezone issues
    const newDate = moment(selectedDate || new Date(goalDate)).format('DD MMM YYYY');
    setGoalDate(newDate);
  };

  useEffect(() => {
    getAsyncStorage('propertyRecommendations')
    .then((propertyRecommendationsFromStorage) => {
      // need to use moment to avoid timezone issues
      const goalDateFromStorage = moment(propertyRecommendationsFromStorage[propertyPensionEnum.GOAL_DATE]).format('DD MMM YYYY');
      const daysUntilGoalFromStorage = propertyRecommendationsFromStorage[propertyPensionEnum.DAYS_UNTIL_GOAL];
      const goalAmountFromStorage = propertyRecommendationsFromStorage[propertyPensionEnum.GOAL_AMOUNT];
      const pensionPredictionFromStorage = propertyRecommendationsFromStorage[propertyPensionEnum.PENSION_PREDICTION];
      const capitalRequiredFromStorage = propertyRecommendationsFromStorage[propertyPensionEnum.CAPITAL_REQUIRED];
      const savingsRateDailyFromStorage = propertyRecommendationsFromStorage[propertyPensionEnum.SAVINGS_RATE_DAILY];
      const savingsRateMonthlyFromStorage = propertyRecommendationsFromStorage[propertyPensionEnum.SAVINGS_RATE_MONTHLY];
      setMaxDaysUntilGoal(propertyRecommendationsFromStorage[propertyPensionEnum.MAX_DAYS_UNTIL_GOAL]);
      setMaxGoalAmount(propertyRecommendationsFromStorage[propertyPensionEnum.MAX_GOAL_AMOUNT]);
      setMaxPensionPrediction(propertyRecommendationsFromStorage[propertyPensionEnum.MAX_PENSION_PREDICTION]);
      setMaxCapitalRequired(propertyRecommendationsFromStorage[propertyPensionEnum.MAX_CAPITAL_REQUIRED]);
      setMaxSavingsRateDaily(propertyRecommendationsFromStorage[propertyPensionEnum.MAX_SAVINGS_RATE_DAILY]);
      setMaxSavingsRateMonthly(propertyRecommendationsFromStorage[propertyPensionEnum.MAX_SAVINGS_RATE_MONTHLY]);
      // set state values
      setGoalDate(goalDateFromStorage);
      setDaysUntilGoal(daysUntilGoalFromStorage);
      setGoalAmount(goalAmountFromStorage);
      setPensionPrediction(pensionPredictionFromStorage);
      setCapitalRequired(capitalRequiredFromStorage);
      setSavingsRateDaily(savingsRateDailyFromStorage);
      setSavingsRateMonthly(savingsRateMonthlyFromStorage);
      setLoading(false);
    })
  }, []);

  const handleScroll = (event) => {
    const newOffset = event.nativeEvent.contentOffset.y + (Dimensions.get('screen').height / 4);
    setScrollOffset(newOffset);
  }

  return (
    <ScrollView
      contentContainerStyle={{flexGrow: 1}} 
      keyboardShouldPersistTaps='handled'
      scrollEventThrottle={16}
      onScroll={handleScroll}>
      {isLoading ? <ActivityIndicator size='large' style={styles.activityIndicator}/> : (
        <View style={styles.mainContainer}>
          <View style={styles.sliderView}>
            <View style={styles.goalDateView}>
              <Text style={styles.textHeader}>{t("Goals.Status.propertyPensionEnum.goalDate")}</Text>
              <Text style={styles.goalDateText}>{goalDate}</Text>
            </View>
            <DateTimePicker
              style={styles.dateTimePicker}
              textColor={WHITE_DARK}
              minimumDate={new Date()}
              testID="dateTimePicker"
              value={new Date(goalDate)}
              mode='date'
              is24Hour={true}
              display="spinner"
              onChange={(event, selectedDate) => {
                if (changeAlertAlreadyDisplayed) {
                  getAsyncStorage('propertyRecommendations')
                  .then(propertyRecommendationsFromStorage => {
                    propertyRecommendationsFromStorage[propertyPensionEnum.GOAL_DATE] = selectedDate;
                    setAsyncStorage('propertyRecommendations', propertyRecommendationsFromStorage)
                    .then(_ => {
                      onDateChange(event, selectedDate);
                    })
                  })
                } else {
                  setDateChangeEventParam(event);
                  setDateChangeSelectedDateParam(selectedDate);
                  setEditingRecommendationAlertEnabled(true);
                }
              }}
            />
          </View>
          <TouchableOpacity style={styles.sliderView} onPress={() => {
            if (!changeAlertAlreadyDisplayed) {
              setEditingRecommendationSliderAlertEnabled(true);
            }
          }}>
            <Text style={styles.textHeader}>{t("Goals.Status.propertyPensionEnum.daysUntilGoal")}</Text>
            <Slider
              disabled={!sliderOneEnabled}
              value={daysUntilGoal}
              onValueChange={sliderPosition => {
                getAsyncStorage('propertyRecommendations')
                .then(propertyRecommendationsFromStorage => {
                  propertyRecommendationsFromStorage[propertyPensionEnum.DAYS_UNTIL_GOAL] = sliderPosition;
                  setAsyncStorage('propertyRecommendations', propertyRecommendationsFromStorage)
                  .then(_ => {
                    setDaysUntilGoal(sliderPosition);
                  })
                })
              }}
              minimumValue={0}
              maximumValue={maxDaysUntilGoal}
              step={1}
              minimumTrackTintColor={theme.MENU_TEXT_COLOR_UNFOCUSED}
              maximumTrackTintColor={theme.SECONDARY_BACKGROUND_COLOR}
              thumbTintColor={theme.RED_MARS}
              style={styles.sliderStyle}
              thumbStyle={styles.sliderThumbStyle}
            />
            <Text style={styles.textFooter}>{formatAmount(Number(daysUntilGoal))}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sliderView} onPress={() => {
            if (!changeAlertAlreadyDisplayed) {
              setEditingRecommendationSliderAlertEnabled(true);
            }
          }}>
            <Text style={styles.textHeader}>{t("Goals.Status.propertyPensionEnum.dailySavingsRate")}</Text>
            <Slider
              disabled={!sliderTwoEnabled}
              value={savingsRateDaily}
              onValueChange={sliderPosition => {
                getAsyncStorage('propertyRecommendations')
                .then(propertyRecommendationsFromStorage => {
                  propertyRecommendationsFromStorage[propertyPensionEnum.SAVINGS_RATE_DAILY] = sliderPosition;
                  setAsyncStorage('propertyRecommendations', propertyRecommendationsFromStorage)
                  .then(_ => {
                    setSavingsRateDaily(sliderPosition);
                  })
                })
              }}
              minimumValue={0}
              maximumValue={maxSavingsRateDaily}
              step={1}
              minimumTrackTintColor={theme.MENU_TEXT_COLOR_UNFOCUSED}
              maximumTrackTintColor={theme.SECONDARY_BACKGROUND_COLOR}
              thumbTintColor={theme.RED_MARS}
              style={styles.sliderStyle}
              thumbStyle={styles.sliderThumbStyle}
            />
            <Text style={styles.textFooter}>{formatAmount(Number(savingsRateDaily))}€</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sliderView} onPress={() => {
            if (!changeAlertAlreadyDisplayed) {
              setEditingRecommendationSliderAlertEnabled(true);
            }
          }}>
            <Text style={styles.textHeader}>{t("Goals.Status.propertyPensionEnum.monthlySavingsRate")}</Text>
            <Slider
              disabled={!sliderThreeEnabled}
              value={savingsRateMonthly}
              onValueChange={sliderPosition => {
                getAsyncStorage('propertyRecommendations')
                .then(propertyRecommendationsFromStorage => {
                  propertyRecommendationsFromStorage[propertyPensionEnum.SAVINGS_RATE_MONTHLY] = sliderPosition;
                  setAsyncStorage('propertyRecommendations', propertyRecommendationsFromStorage)
                  .then(_ => {
                    setSavingsRateMonthly(sliderPosition);
                  })
                })
              }}
              minimumValue={0}
              maximumValue={maxSavingsRateMonthly}
              step={1}
              minimumTrackTintColor={theme.MENU_TEXT_COLOR_UNFOCUSED}
              maximumTrackTintColor={theme.SECONDARY_BACKGROUND_COLOR}
              thumbTintColor={theme.RED_MARS}
              style={styles.sliderStyle}
              thumbStyle={styles.sliderThumbStyle}
            />
            <Text style={styles.textFooter}>{formatAmount(Number(savingsRateMonthly))}€</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sliderView} onPress={() => {
            if (!changeAlertAlreadyDisplayed) {
              setEditingRecommendationSliderAlertEnabled(true);
            }
          }}>
            <View style={styles.anlageTitleView}>
              <Text style={styles.textHeader}>{t("Goals.realEstatePensionPrediction")}</Text>
              <TouchableOpacity style={styles.infoButton} onPress={() => {
                setPropertyPensionExplanationModalAlertEnabled(true);
              }}>
                <Text style={styles.infoButtonText}>i</Text>
              </TouchableOpacity>
            </View>
            <Slider
              disabled={!sliderFourEnabled}
              value={pensionPrediction}
              onValueChange={sliderPosition => {
                getAsyncStorage('propertyRecommendations')
                .then(propertyRecommendationsFromStorage => {
                  propertyRecommendationsFromStorage[propertyPensionEnum.PENSION_PREDICTION] = sliderPosition;
                  setAsyncStorage('propertyRecommendations', propertyRecommendationsFromStorage)
                  .then(_ => {
                    setPensionPrediction(sliderPosition);
                  })
                })
              }}
              minimumValue={0}
              maximumValue={maxPensionPrediction}
              step={1}
              minimumTrackTintColor={theme.MENU_TEXT_COLOR_UNFOCUSED}
              maximumTrackTintColor={theme.SECONDARY_BACKGROUND_COLOR}
              thumbTintColor={theme.RED_MARS}
              style={styles.sliderStyle}
              thumbStyle={styles.sliderThumbStyle}
            />
            <Text style={styles.textFooter}>{formatAmount(Number(pensionPrediction))}€</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sliderView} onPress={() => {
            if (!changeAlertAlreadyDisplayed) {
              setEditingRecommendationSliderAlertEnabled(true);
            }
          }}>
            <View style={styles.anlageTitleView}>
              <Text style={styles.textHeader}>{t("Goals.realEstateMeasure")}</Text>
              <TouchableOpacity style={styles.infoButton} onPress={() => {
                  setPropertyMeasureExplanationModalAlertEnabled(true);
                }}>
                  <Text style={styles.infoButtonText}>i</Text>
              </TouchableOpacity>
            </View>
            <Slider
              disabled={!sliderFiveEnabled}
              value={goalAmount}
              onValueChange={sliderPosition => {
                getAsyncStorage('propertyRecommendations')
                .then(propertyRecommendationsFromStorage => {
                  propertyRecommendationsFromStorage[propertyPensionEnum.GOAL_AMOUNT] = sliderPosition;
                  setAsyncStorage('propertyRecommendations', propertyRecommendationsFromStorage)
                  .then(_ => {
                    setGoalAmount(sliderPosition);
                  })
                })
              }}
              minimumValue={0}
              maximumValue={maxGoalAmount}
              step={1}
              minimumTrackTintColor={theme.MENU_TEXT_COLOR_UNFOCUSED}
              maximumTrackTintColor={theme.SECONDARY_BACKGROUND_COLOR}
              thumbTintColor={theme.RED_MARS}
              style={styles.sliderStyle}
              thumbStyle={styles.sliderThumbStyle}
            />
            <Text style={styles.textFooter}>{formatAmount(Number(goalAmount))}€</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sliderView} onPress={() => {
            if (!changeAlertAlreadyDisplayed) {
              setEditingRecommendationSliderAlertEnabled(true);
            }
          }}>
            <View style={styles.anlageTitleView}>
              <Text style={styles.textHeader}>{t("Goals.equity")}</Text>
              <TouchableOpacity style={styles.infoButton} onPress={() => {
                setCapitalExplanationModalAlertEnabled(true);
              }}>
                <Text style={styles.infoButtonText}>i</Text>
              </TouchableOpacity>
            </View>
            <Slider
              disabled={!sliderSixEnabled}
              value={capitalRequired}
              onValueChange={sliderPosition => {
                getAsyncStorage('propertyRecommendations')
                .then(propertyRecommendationsFromStorage => {
                  propertyRecommendationsFromStorage[propertyPensionEnum.CAPITAL_REQUIRED] = sliderPosition;
                  setAsyncStorage('propertyRecommendations', propertyRecommendationsFromStorage)
                  .then(_ => {
                    setCapitalRequired(sliderPosition);
                  })
                })
              }}
              minimumValue={0}
              maximumValue={maxCapitalRequired}
              step={1}
              minimumTrackTintColor={theme.MENU_TEXT_COLOR_UNFOCUSED}
              maximumTrackTintColor={theme.SECONDARY_BACKGROUND_COLOR}
              thumbTintColor={theme.RED_MARS}
              style={styles.sliderStyle}
              thumbStyle={styles.sliderThumbStyle}
            />
            <Text style={styles.textFooter}>{formatAmount(Number(capitalRequired))}€</Text>
          </TouchableOpacity>
          <View style={styles.continueButtonView}>
            <TouchableOpacity style={styles.continueButton} onPress={() => {
              navigation.navigate(t("Goals.Screens.Goals"), {
              });
            }}>
              <Text style={styles.continueButtonText}>{t("done")}</Text>
            </TouchableOpacity>
          </View>
          {editingRecommendationAlertEnabled && (
            <TwoButtonChangeRecommendationAlertModalDateTimePicker
              modalAlertEnabled={editingRecommendationAlertEnabled} 
              setModalAlertEnabled={setEditingRecommendationAlertEnabled} 
              slidersToBeEnabledFunctions={slidersToBeEnabledFunctions}
              onDateChangeFunction={onDateChange}
              onDateChangeParam1={dateChangeEventParam}
              onDateChangeParam2={dateChangeSelectedDateParam}
              setChangeAlertAlreadyDisplayedFunction={setChangeAlertAlreadyDisplayed}
              scrollOffset={scrollOffset}
            />
          )}
          {editingRecommendationSliderAlertEnabled && (
            <TwoButtonChangeRecommendationAlertModalSlider
              modalAlertEnabled={editingRecommendationSliderAlertEnabled} 
              setModalAlertEnabled={setEditingRecommendationSliderAlertEnabled} 
              slidersToBeEnabledFunctions={slidersToBeEnabledFunctions}
              setChangeAlertAlreadyDisplayedFunction={setChangeAlertAlreadyDisplayed}
              scrollOffset={scrollOffset}
            />
          )}
          {propertyPensionExplanationModalAlertEnabled && (
            <PropertyPensionExplanationModalAlertOK
              modalAlertEnabled={propertyPensionExplanationModalAlertEnabled} 
              setModalAlertEnabled={setPropertyPensionExplanationModalAlertEnabled}
              scrollOffset={scrollOffset} 
            />
          )}
          {propertyMeasureExplanationModalAlertEnabled && (
            <PropertyMeasureExplanationModalAlertOK
              modalAlertEnabled={propertyMeasureExplanationModalAlertEnabled} 
              setModalAlertEnabled={setPropertyMeasureExplanationModalAlertEnabled}
              scrollOffset={scrollOffset} 
            />
          )}
          {capitalExplanationModalAlertEnabled && (
            <CapitalExplanationModalAlertOK
              modalAlertEnabled={capitalExplanationModalAlertEnabled} 
              setModalAlertEnabled={setCapitalExplanationModalAlertEnabled}
              scrollOffset={scrollOffset} 
            />
          )}
        </View>
      )}
    </ScrollView>
  );
}