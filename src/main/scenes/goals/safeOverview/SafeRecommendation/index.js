import React, {useEffect, useState} from 'react';
import {
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {Dimensions} from 'react-native';
import {WHITE_DARK} from 'resources/styles/colours';
import {getAsyncStorage, setAsyncStorage} from 'src/util/StorageHelper';
import {formatAmount} from 'src/util/HelperFunctions';
import DateTimePicker from '@react-native-community/datetimepicker';
import {Slider} from '@miblanchard/react-native-slider';
import {goalEnum} from 'src/scenes/goals/util/GoalsCalculationUtil';
import {
  TwoButtonChangeRecommendationAlertModalDateTimePicker,
  TwoButtonChangeRecommendationAlertModalSlider,
} from 'src/util/AlertModal';
import {
  PropertyMeasureExplanationModalAlertOK,
  PropertyPensionExplanationModalAlertOK,
  CapitalExplanationModalAlertOK,
} from '../SafeRecommendationScreenModalAlert';
import {useSelector} from 'react-redux';
import {getStyles} from './styles';
import {useTranslation} from 'react-i18next';
import Icon from 'react-native-vector-icons/Ionicons';
import {GREY_DARK_EXTRA_1} from '../../../../resources/styles/colours';

const moment = require('moment');

export function SafeRecommendation({route, navigation}) {
  const {t} = useTranslation();
  const [isLoading, setLoading] = useState(true);
  // for states
  const [goalDate, setGoalDate] = useState(null); // TODO: get from DB
  const [daysUntilGoal, setDaysUntilGoal] = useState(null); // TODO: get from DB
  const [goalAmount, setGoalAmount] = useState(null); // TODO: get from DB
  const [pensionPrediction, setPensionPrediction] = useState(null); // TODO: get from DB
  const [capitalRequired, setCapitalRequired] = useState(null); // TODO: get from DB
  const [savingsRateDaily, setSavingsRateDaily] = useState(null); // TODO: get from DB
  const [savingsRateMonthly, setSavingsRateMonthly] = useState(null); // TODO: get from DB
  const [goalAmountRate, setGoalAmountRate] = useState(null); // TODO: get from DB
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
  const [sliderSixEnabled, setSliderSixEnabled] = useState(false);
  const [
    propertyPensionExplanationModalAlertEnabled,
    setPropertyPensionExplanationModalAlertEnabled,
  ] = useState(false);
  const [
    propertyMeasureExplanationModalAlertEnabled,
    setPropertyMeasureExplanationModalAlertEnabled,
  ] = useState(false);
  const [
    capitalExplanationModalAlertEnabled,
    setCapitalExplanationModalAlertEnabled,
  ] = useState(false);
  const slidersToBeEnabledFunctions = [
    setSliderOneEnabled,
    setSliderTwoEnabled,
    setSliderThreeEnabled,
    setSliderFourEnabled,
    setSliderFiveEnabled,
    setSliderSixEnabled,
  ];
  const [maxDaysUntilGoal, setMaxDaysUntilGoal] = useState(0);
  const [maxGoalAmount, setMaxGoalAmount] = useState(0);
  const [maxPensionPrediction, setMaxPensionPrediction] = useState(0);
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
    getAsyncStorage('safeRecommendations').then(
      propertyRecommendationsFromStorage => {
        // need to use moment to avoid timezone issues
        const goalDateFromStorage = moment(
          propertyRecommendationsFromStorage[goalEnum.GOAL_DATE],
        ).format('DD MMM YYYY');
        const daysUntilGoalFromStorage =
          propertyRecommendationsFromStorage[goalEnum.DAYS_UNTIL_GOAL];
        const goalAmountFromStorage =
          propertyRecommendationsFromStorage[goalEnum.GOAL_AMOUNT];
        const pensionPredictionFromStorage =
          propertyRecommendationsFromStorage[goalEnum.PENSION_PREDICTION];
        const capitalRequiredFromStorage =
          propertyRecommendationsFromStorage[goalEnum.CAPITAL_REQUIRED];
        const savingsRateDailyFromStorage =
          propertyRecommendationsFromStorage[goalEnum.SAVINGS_RATE_DAILY];
        const savingsRateMonthlyFromStorage =
          propertyRecommendationsFromStorage[goalEnum.SAVINGS_RATE_MONTHLY];
        setMaxDaysUntilGoal(
          propertyRecommendationsFromStorage[goalEnum.MAX_DAYS_UNTIL_GOAL],
        );
        setMaxGoalAmount(
          propertyRecommendationsFromStorage[goalEnum.MAX_GOAL_AMOUNT],
        );
        setMaxPensionPrediction(
          propertyRecommendationsFromStorage[goalEnum.MAX_PENSION_PREDICTION],
        );
        setMaxCapitalRequired(
          propertyRecommendationsFromStorage[goalEnum.MAX_CAPITAL_REQUIRED],
        );
        setMaxSavingsRateDaily(
          propertyRecommendationsFromStorage[goalEnum.MAX_SAVINGS_RATE_DAILY],
        );
        setMaxSavingsRateMonthly(
          propertyRecommendationsFromStorage[goalEnum.MAX_SAVINGS_RATE_MONTHLY],
        );
        // set state values
        setGoalDate(goalDateFromStorage);
        setDaysUntilGoal(daysUntilGoalFromStorage);
        setGoalAmount(goalAmountFromStorage);
        setPensionPrediction(pensionPredictionFromStorage);
        setCapitalRequired(capitalRequiredFromStorage);
        setSavingsRateDaily(savingsRateDailyFromStorage);
        setSavingsRateMonthly(savingsRateMonthlyFromStorage);
        setLoading(false);
      },
    );
  }, []);

  const handleScroll = event => {
    const newOffset =
      event.nativeEvent.contentOffset.y + Dimensions.get('screen').height / 4;
    setScrollOffset(newOffset);
  };
  const currentDate = moment().format('DD MMM YY');

  return (
    <ScrollView
      contentContainerStyle={{flexGrow: 1}}
      keyboardShouldPersistTaps="handled"
      scrollEventThrottle={16}
      onScroll={handleScroll}>
      {/* {isLoading ? (
        <ActivityIndicator size="large" style={styles.activityIndicator} />
      ) : ( */}
      <View style={styles.mainContainer}>
        <View style={styles.sliderView}>
          <View style={styles.goalDateView}>
            <Text style={styles.textWhite}>
              {t('Goals.Status.goalEnum.goalDate')}
            </Text>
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
                  getAsyncStorage('safeRecommendations').then(
                    propertyRecommendationsFromStorage => {
                      propertyRecommendationsFromStorage[goalEnum.GOAL_DATE] =
                        selectedDate;
                      setAsyncStorage(
                        'safeRecommendations',
                        propertyRecommendationsFromStorage,
                      ).then(_ => {
                        onDateChange(event, selectedDate);
                      });
                    },
                  );
                } else {
                  console.log('=========ELSE============');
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
              getAsyncStorage('safeRecommendations').then(
                propertyRecommendationsFromStorage => {
                  propertyRecommendationsFromStorage[goalEnum.DAYS_UNTIL_GOAL] =
                    sliderPosition;
                  setAsyncStorage(
                    'safeRecommendations',
                    propertyRecommendationsFromStorage,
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
              getAsyncStorage('safeRecommendations').then(
                propertyRecommendationsFromStorage => {
                  propertyRecommendationsFromStorage[
                    goalEnum.SAVINGS_RATE_DAILY
                  ] = sliderPosition;
                  setAsyncStorage(
                    'safeRecommendations',
                    propertyRecommendationsFromStorage,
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
              getAsyncStorage('safeRecommendations').then(
                propertyRecommendationsFromStorage => {
                  propertyRecommendationsFromStorage[
                    goalEnum.SAVINGS_RATE_MONTHLY
                  ] = sliderPosition;
                  setAsyncStorage(
                    'safeRecommendations',
                    propertyRecommendationsFromStorage,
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
            <Text style={styles.textHeader}>
              {t('Goals.Status.goalEnum.GoalAmount')}
            </Text>
            <Text style={styles.textFooter}>
              {formatAmount(Number(goalAmountRate))}€
            </Text>
          </View>
          <Slider
            disabled={!sliderThreeEnabled}
            value={goalAmountRate}
            onValueChange={sliderPosition => {
              getAsyncStorage('safeRecommendations').then(
                propertyRecommendationsFromStorage => {
                  propertyRecommendationsFromStorage[
                    goalEnum.SAVINGS_RATE_MONTHLY
                  ] = sliderPosition;
                  setAsyncStorage(
                    'safeRecommendations',
                    propertyRecommendationsFromStorage,
                  ).then(_ => {
                    setGoalAmountRate(sliderPosition);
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
        {/* <TouchableOpacity
          style={styles.sliderView}
          onPress={() => {
            if (!changeAlertAlreadyDisplayed) {
              setEditingRecommendationSliderAlertEnabled(true);
            }
          }}>
          <View style={styles.rowContainer}>
            <View style={styles.anlageTitleView}>
              <Text style={styles.textHeader}>
                {t('Goals.realEstatePensionPrediction')}
              </Text>
              <TouchableOpacity
                style={styles.infoButton}
                onPress={() => {
                  setPropertyPensionExplanationModalAlertEnabled(true);
                }}>
                <Text style={styles.infoButtonText}>i</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.textFooter}>
              {formatAmount(Number(pensionPrediction))}€
            </Text>
          </View>
          <Slider
            disabled={!sliderFourEnabled}
            value={pensionPrediction}
            onValueChange={sliderPosition => {
              getAsyncStorage('safeRecommendations').then(
                propertyRecommendationsFromStorage => {
                  propertyRecommendationsFromStorage[
                    goalEnum.PENSION_PREDICTION
                  ] = sliderPosition;
                  setAsyncStorage(
                    'safeRecommendations',
                    propertyRecommendationsFromStorage,
                  ).then(_ => {
                    setPensionPrediction(sliderPosition);
                  });
                },
              );
            }}
            minimumValue={0}
            maximumValue={maxPensionPrediction}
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
                {t('Goals.realEstateMeasure')}
              </Text>
              <TouchableOpacity
                style={styles.infoButton}
                onPress={() => {
                  setPropertyMeasureExplanationModalAlertEnabled(true);
                }}>
                <Text style={styles.infoButtonText}>i</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.textFooter}>
              {formatAmount(Number(goalAmount))}€
            </Text>
          </View>
          <Slider
            disabled={!sliderFiveEnabled}
            value={goalAmount}
            onValueChange={sliderPosition => {
              getAsyncStorage('safeRecommendations').then(
                propertyRecommendationsFromStorage => {
                  propertyRecommendationsFromStorage[goalEnum.GOAL_AMOUNT] =
                    sliderPosition;
                  setAsyncStorage(
                    'safeRecommendations',
                    propertyRecommendationsFromStorage,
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
              <Text style={styles.textHeader}>{t('Goals.equity')}</Text>
              <TouchableOpacity
                style={styles.infoButton}
                onPress={() => {
                  setCapitalExplanationModalAlertEnabled(true);
                }}>
                <Text style={styles.infoButtonText}>i</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.textFooter}>
              {formatAmount(Number(capitalRequired))}€
            </Text>
          </View>
          <Slider
            disabled={!sliderSixEnabled}
            value={capitalRequired}
            onValueChange={sliderPosition => {
              getAsyncStorage('safeRecommendations').then(
                propertyRecommendationsFromStorage => {
                  propertyRecommendationsFromStorage[
                    goalEnum.CAPITAL_REQUIRED
                  ] = sliderPosition;
                  setAsyncStorage(
                    'safeRecommendations',
                    propertyRecommendationsFromStorage,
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
        </TouchableOpacity> */}

        <Text style={[styles.textHeader, styles.centerText]}>
          {t('Goals.safeDecision')}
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
        {propertyPensionExplanationModalAlertEnabled && (
          <PropertyPensionExplanationModalAlertOK
            modalAlertEnabled={propertyPensionExplanationModalAlertEnabled}
            setModalAlertEnabled={
              setPropertyPensionExplanationModalAlertEnabled
            }
            scrollOffset={scrollOffset}
          />
        )}
        {propertyMeasureExplanationModalAlertEnabled && (
          <PropertyMeasureExplanationModalAlertOK
            modalAlertEnabled={propertyMeasureExplanationModalAlertEnabled}
            setModalAlertEnabled={
              setPropertyMeasureExplanationModalAlertEnabled
            }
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
      {/* )} */}
    </ScrollView>
  );
}
