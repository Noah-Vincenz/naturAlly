import React, { useEffect, useState } from 'react';
import {
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Dimensions } from 'react-native';
import { WHITE_DARK } from 'resources/styles/colours';
import { getAsyncStorage, setAsyncStorage } from 'src/util/StorageHelper';
import { formatAmount } from 'src/util/HelperFunctions';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Slider } from '@miblanchard/react-native-slider';
import { goalEnum } from 'src/scenes/goals/util/GoalsCalculationUtil';
import {
  TwoButtonChangeRecommendationAlertModalDateTimePicker,
  TwoButtonChangeRecommendationAlertModalSlider,
} from 'src/util/AlertModal';
import {
  GoalAmountExplanationModalAlertOK,
  PensionAmountPredictionExplanationModalAlertOK,
} from '../PensionRecommendationScreenModalAlert';
import { useSelector } from 'react-redux';
import { getStyles } from './styles';
import { useTranslation } from 'react-i18next';
import Icon from 'react-native-vector-icons/Ionicons';
import { GREY_DARK_EXTRA_1 } from '../../../../resources/styles/colours';

const moment = require('moment');

export function PensionRecommendation({ route, navigation }) {
  const { t } = useTranslation();
  const [isLoading, setLoading] = useState(true);
  // for states
  const [goalDate, setGoalDate] = useState(null); // TODO: get from DB
  const [daysUntilGoal, setDaysUntilGoal] = useState(null); // TODO: get from DB
  const [goalAmount, setGoalAmount] = useState(null); // TODO: get from DB
  // TODO: to be renamed; also in GoalCalculationUtil
  const [capitalRequired, setCapitalRequired] = useState(null); // TODO: get from DB
  const [savingsRateDaily, setSavingsRateDaily] = useState(null); // TODO: get from DB
  const [savingsRateMonthly, setSavingsRateMonthly] = useState(null); // TODO: get from DB
  const [
    editingRecommendationAlertEnabled,
    setEditingRecommendationAlertEnabled,
  ] = useState(false);
  const [
    editingRecommendationSliderAlertEnabled,
    setEditingRecommendationSliderAlertEnabled,
  ] = useState(false);
  const [dateChangeEventParam, setDateChangeEventParam] = useState(null);
  const [dateChangeSelectedDateParam, setDateChangeSelectedDateParam] =
    useState(null);
  const [changeAlertAlreadyDisplayed, setChangeAlertAlreadyDisplayed] =
    useState(false);
  const [scrollOffset, setScrollOffset] = useState(
    Dimensions.get('screen').height / 4,
  );
  const [sliderOneEnabled, setSliderOneEnabled] = useState(false);
  const [sliderTwoEnabled, setSliderTwoEnabled] = useState(false);
  const [sliderThreeEnabled, setSliderThreeEnabled] = useState(false);
  const [sliderFourEnabled, setSliderFourEnabled] = useState(false);
  const [sliderFiveEnabled, setSliderFiveEnabled] = useState(false);
  const [
    goalAmountExplanationModalAlertEnabled,
    setGoalAmountExplanationModalAlertEnabled,
  ] = useState(false);
  const [
    pensionAmountPredictionExplanationModalAlertEnabled,
    setPensionAmountPredictionExplanationModalAlertEnabled,
  ] = useState(false);
  const slidersToBeEnabledFunctions = [
    setSliderOneEnabled,
    setSliderTwoEnabled,
    setSliderThreeEnabled,
    setSliderFourEnabled,
    setSliderFiveEnabled,
  ];
  const [maxDaysUntilGoal, setMaxDaysUntilGoal] = useState(0);
  const [maxGoalAmount, setMaxGoalAmount] = useState(0);
  const [maxCapitalRequired, setMaxCapitalRequired] = useState(0);
  const [maxSavingsRateDaily, setMaxSavingsRateDaily] = useState(0);
  const [maxSavingsRateMonthly, setMaxSavingsRateMonthly] = useState(0);
  const [isDropDown, setIsDropDown] = useState(false);
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);

  const onDateChange = (event, selectedDate) => {
    // need to use moment to avoid timezone issues
    const newDate = moment(selectedDate || new Date(goalDate)).format(
      'DD MMM YYYY',
    );
    setGoalDate(newDate);
  };

  useEffect(() => {
    getAsyncStorage('pensionRecommendations').then(
      pensionRecommendationsFromStorage => {
        // need to use moment to avoid timezone issues
        const goalDateFromStorage = moment(
          pensionRecommendationsFromStorage[goalEnum.GOAL_DATE],
        ).format('DD MMM YYYY');
        const daysUntilGoalFromStorage =
          pensionRecommendationsFromStorage[goalEnum.DAYS_UNTIL_GOAL];
        const goalAmountFromStorage =
          pensionRecommendationsFromStorage[goalEnum.GOAL_AMOUNT];
        const capitalRequiredFromStorage =
          pensionRecommendationsFromStorage[goalEnum.CAPITAL_REQUIRED]; // TODO: to be renamed; also in GoalCalculationUtil
        const savingsRateDailyFromStorage =
          pensionRecommendationsFromStorage[goalEnum.SAVINGS_RATE_DAILY];
        const savingsRateMonthlyFromStorage =
          pensionRecommendationsFromStorage[goalEnum.SAVINGS_RATE_MONTHLY];
        setMaxDaysUntilGoal(
          pensionRecommendationsFromStorage[goalEnum.MAX_DAYS_UNTIL_GOAL],
        );
        setMaxGoalAmount(
          pensionRecommendationsFromStorage[goalEnum.MAX_GOAL_AMOUNT],
        );
        setMaxCapitalRequired(
          pensionRecommendationsFromStorage[goalEnum.MAX_CAPITAL_REQUIRED],
        );
        setMaxSavingsRateDaily(
          pensionRecommendationsFromStorage[goalEnum.MAX_SAVINGS_RATE_DAILY],
        );
        setMaxSavingsRateMonthly(
          pensionRecommendationsFromStorage[goalEnum.MAX_SAVINGS_RATE_MONTHLY],
        );
        // set state values
        setGoalDate(goalDateFromStorage);
        setDaysUntilGoal(daysUntilGoalFromStorage);
        setGoalAmount(goalAmountFromStorage);
        setCapitalRequired(capitalRequiredFromStorage);
        setSavingsRateDaily(savingsRateDailyFromStorage);
        setSavingsRateMonthly(savingsRateMonthlyFromStorage);
        setLoading(false);
      },
    );
  }, []);

  const handleScroll = event => {
    setScrollOffset(
      event.nativeEvent.contentOffset.y + Dimensions.get('screen').height / 4,
    );
  };

  const currentDate = moment().format('DD MMM YY');

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
      scrollEventThrottle={16}
      onScroll={handleScroll}>
      {/* {!isLoading ? (
        <ActivityIndicator size="large" style={styles.activityIndicator} />
      ) : ( */}
        <View style={styles.mainContainer}>
          <View style={styles.sliderView}>
            <View style={styles.rowContainer}>
              <Text style={styles.textWhite}>{t('Goals.pensionStart')}</Text>
              <TouchableOpacity onPress={() => setIsDropDown(!isDropDown)}>
                <Text style={styles.goalDateText}>
                  {goalDate ? goalDate : currentDate}
                  <Icon
                    name={!isDropDown ? 'chevron-down' : 'chevron-up'}
                    color={theme.PRIMARY_TEXT_COLOR}
                    size={14}
                    style={styles.horizontalSpace}
                  />
                </Text>
              </TouchableOpacity>
            </View>
            {isDropDown ? (
              <DateTimePicker
                style={styles.dateTimePicker}
                textColor={WHITE_DARK}
                minimumDate={new Date()}
                testID="dateTimePicker"
                value={new Date(goalDate)}
                mode="date"
                is24Hour={true}
                display="spinner"
                onChange={(event, selectedDate) => {
                  if (changeAlertAlreadyDisplayed) {
                    getAsyncStorage('pensionRecommendations').then(
                      pensionRecommendationsFromStorage => {
                        pensionRecommendationsFromStorage[goalEnum.GOAL_DATE] =
                          selectedDate;
                        setAsyncStorage(
                          'pensionRecommendations',
                          pensionRecommendationsFromStorage,
                        ).then(_ => {
                          onDateChange(event, selectedDate);
                        });
                      },
                    );
                  } else {
                    setDateChangeEventParam(event);
                    setDateChangeSelectedDateParam(selectedDate);
                    setEditingRecommendationAlertEnabled(true);
                  }
                }}
              />
            ) : null}
          </View>
          <TouchableOpacity
            style={styles.sliderView}
            onPress={() => {
              if (!changeAlertAlreadyDisplayed) {
                setEditingRecommendationSliderAlertEnabled(true);
              }
            }}>
            <View style={styles.rowContainer}>
              <Text style={styles.textHeader}>
                {t('Goals.Status.goalEnum.daysUntilGoal')}
              </Text>
              <Text style={styles.textFooter}>
                {formatAmount(Number(daysUntilGoal))}
              </Text>
            </View>
            <Slider
              disabled={!sliderOneEnabled}
              value={daysUntilGoal}
              onValueChange={sliderPosition => {
                getAsyncStorage('pensionRecommendations').then(
                  pensionRecommendationsFromStorage => {
                    pensionRecommendationsFromStorage[
                      goalEnum.DAYS_UNTIL_GOAL
                    ] = sliderPosition;
                    setAsyncStorage(
                      'pensionRecommendations',
                      pensionRecommendationsFromStorage,
                    ).then(_ => {
                      setDaysUntilGoal(sliderPosition);
                    });
                  },
                );
              }}
              minimumValue={0}
              maximumValue={maxDaysUntilGoal}
              step={1}
              maximumTrackTintColor={GREY_DARK_EXTRA_1}
              minimumTrackTintColor={theme.RED_MARS}
              thumbTintColor={theme.RED_MARS}
              trackStyle={styles.trackStyle}
              style={styles.sliderStyle}
              thumbStyle={styles.sliderThumbStyle}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.sliderView}
            onPress={() => {
              if (!changeAlertAlreadyDisplayed) {
                setEditingRecommendationSliderAlertEnabled(true);
              }
            }}>
            <View style={styles.rowContainer}>
              <Text style={styles.textHeader}>
                {t('Goals.Status.goalEnum.dailySavingsRate')}
              </Text>
              <Text style={styles.textFooter}>
                {formatAmount(Number(savingsRateDaily))}€
              </Text>
            </View>
            <Slider
              disabled={!sliderTwoEnabled}
              value={savingsRateDaily}
              onValueChange={sliderPosition => {
                getAsyncStorage('pensionRecommendations').then(
                  pensionRecommendationsFromStorage => {
                    pensionRecommendationsFromStorage[
                      goalEnum.SAVINGS_RATE_DAILY
                    ] = sliderPosition;
                    setAsyncStorage(
                      'pensionRecommendations',
                      pensionRecommendationsFromStorage,
                    ).then(_ => {
                      setSavingsRateDaily(sliderPosition);
                    });
                  },
                );
              }}
              minimumValue={0}
              maximumValue={maxSavingsRateDaily}
              step={1}
              maximumTrackTintColor={GREY_DARK_EXTRA_1}
              minimumTrackTintColor={theme.RED_MARS}
              thumbTintColor={theme.RED_MARS}
              trackStyle={styles.trackStyle}
              style={styles.sliderStyle}
              thumbStyle={styles.sliderThumbStyle}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.sliderView}
            onPress={() => {
              if (!changeAlertAlreadyDisplayed) {
                setEditingRecommendationSliderAlertEnabled(true);
              }
            }}>
            <View style={styles.rowContainer}>
              <Text style={styles.textHeader}>
                {t('Goals.Status.goalEnum.monthlySavingsRate')}
              </Text>
              <Text style={styles.textFooter}>
                {formatAmount(Number(savingsRateMonthly))}€
              </Text>
            </View>
            <Slider
              disabled={!sliderThreeEnabled}
              value={savingsRateMonthly}
              onValueChange={sliderPosition => {
                getAsyncStorage('pensionRecommendations').then(
                  pensionRecommendationsFromStorage => {
                    pensionRecommendationsFromStorage[
                      goalEnum.SAVINGS_RATE_MONTHLY
                    ] = sliderPosition;
                    setAsyncStorage(
                      'pensionRecommendations',
                      pensionRecommendationsFromStorage,
                    ).then(_ => {
                      setSavingsRateMonthly(sliderPosition);
                    });
                  },
                );
              }}
              minimumValue={0}
              maximumValue={maxSavingsRateMonthly}
              step={1}
              maximumTrackTintColor={GREY_DARK_EXTRA_1}
              minimumTrackTintColor={theme.RED_MARS}
              thumbTintColor={theme.RED_MARS}
              trackStyle={styles.trackStyle}
              style={styles.sliderStyle}
              thumbStyle={styles.sliderThumbStyle}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.sliderView}
            onPress={() => {
              if (!changeAlertAlreadyDisplayed) {
                setEditingRecommendationSliderAlertEnabled(true);
              }
            }}>
            <View style={styles.rowContainer}>
              <View style={styles.anlageTitleView}>
                <Text style={styles.textHeader}>
                  {t('Goals.Status.goalEnum.pensionPredictionMonthly')}
                </Text>
                <TouchableOpacity
                  style={styles.infoButton}
                  onPress={() => {
                    setGoalAmountExplanationModalAlertEnabled(true);
                  }}>
                  <Text style={styles.infoButtonText}>i</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.textFooter}>
                {formatAmount(Number(goalAmount))}€
              </Text>
            </View>
            <Slider
              disabled={!sliderFourEnabled}
              value={goalAmount}
              onValueChange={sliderPosition => {
                getAsyncStorage('pensionRecommendations').then(
                  pensionRecommendationsFromStorage => {
                    pensionRecommendationsFromStorage[goalEnum.GOAL_AMOUNT] =
                      sliderPosition;
                    setAsyncStorage(
                      'pensionRecommendations',
                      pensionRecommendationsFromStorage,
                    ).then(_ => {
                      setGoalAmount(sliderPosition);
                    });
                  },
                );
              }}
              minimumValue={0}
              maximumValue={maxGoalAmount}
              step={1}
              maximumTrackTintColor={GREY_DARK_EXTRA_1}
              minimumTrackTintColor={theme.RED_MARS}
              thumbTintColor={theme.RED_MARS}
              trackStyle={styles.trackStyle}
              style={styles.sliderStyle}
              thumbStyle={styles.sliderThumbStyle}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.sliderView}
            onPress={() => {
              if (!changeAlertAlreadyDisplayed) {
                setEditingRecommendationSliderAlertEnabled(true);
              }
            }}>
            <View style={styles.rowContainer}>
              <View style={styles.anlageTitleView}>
                <Text style={styles.textHeader}>
                  {t('Goals.pensionValuePrediction')}
                </Text>
                <TouchableOpacity
                  style={styles.infoButton}
                  onPress={() => {
                    setPensionAmountPredictionExplanationModalAlertEnabled(
                      true,
                    );
                  }}>
                  <Text style={styles.infoButtonText}>i</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.textFooter}>
                {formatAmount(Number(capitalRequired))}€
              </Text>
            </View>
            <Slider
              disabled={!sliderFiveEnabled}
              value={capitalRequired}
              onValueChange={sliderPosition => {
                getAsyncStorage('pensionRecommendations').then(
                  pensionRecommendationsFromStorage => {
                    pensionRecommendationsFromStorage[
                      goalEnum.CAPITAL_REQUIRED
                    ] = sliderPosition;
                    setAsyncStorage(
                      'pensionRecommendations',
                      pensionRecommendationsFromStorage,
                    ).then(_ => {
                      setCapitalRequired(sliderPosition);
                    });
                  },
                );
              }}
              minimumValue={0}
              maximumValue={maxCapitalRequired}
              step={1}
              maximumTrackTintColor={GREY_DARK_EXTRA_1}
              minimumTrackTintColor={theme.RED_MARS}
              thumbTintColor={theme.RED_MARS}
              trackStyle={styles.trackStyle}
              style={styles.sliderStyle}
              thumbStyle={styles.sliderThumbStyle}
            />
          </TouchableOpacity>

          <Text style={[styles.textHeader, styles.centerText]}>
            {t('Goals.pensionDecision')}
          </Text>

          <TouchableOpacity
            style={[styles.continueButton, styles.continueButtonView]}
            onPress={() => {
              navigation.navigate(t('Goals.Screens.Goals'), {});
            }}>
            <Text style={styles.textWhite}>{t('done').toUpperCase()}</Text>
          </TouchableOpacity>

          {editingRecommendationAlertEnabled && (
            <TwoButtonChangeRecommendationAlertModalDateTimePicker
              modalAlertEnabled={editingRecommendationAlertEnabled}
              setModalAlertEnabled={setEditingRecommendationAlertEnabled}
              slidersToBeEnabledFunctions={slidersToBeEnabledFunctions}
              onDateChangeFunction={onDateChange}
              onDateChangeParam1={dateChangeEventParam}
              onDateChangeParam2={dateChangeSelectedDateParam}
              setChangeAlertAlreadyDisplayedFunction={
                setChangeAlertAlreadyDisplayed
              }
              scrollOffset={scrollOffset}
            />
          )}
          {editingRecommendationSliderAlertEnabled && (
            <TwoButtonChangeRecommendationAlertModalSlider
              modalAlertEnabled={editingRecommendationSliderAlertEnabled}
              setModalAlertEnabled={setEditingRecommendationSliderAlertEnabled}
              slidersToBeEnabledFunctions={slidersToBeEnabledFunctions}
              setChangeAlertAlreadyDisplayedFunction={
                setChangeAlertAlreadyDisplayed
              }
              scrollOffset={scrollOffset}
            />
          )}
          {goalAmountExplanationModalAlertEnabled && (
            <GoalAmountExplanationModalAlertOK
              modalAlertEnabled={goalAmountExplanationModalAlertEnabled}
              setModalAlertEnabled={setGoalAmountExplanationModalAlertEnabled}
              scrollOffset={scrollOffset}
            />
          )}
          {pensionAmountPredictionExplanationModalAlertEnabled && (
            <PensionAmountPredictionExplanationModalAlertOK
              modalAlertEnabled={
                pensionAmountPredictionExplanationModalAlertEnabled
              }
              setModalAlertEnabled={
                setPensionAmountPredictionExplanationModalAlertEnabled
              }
              scrollOffset={scrollOffset}
            />
          )}
        </View>
      {/* )} */}
    </ScrollView>
  );
}
