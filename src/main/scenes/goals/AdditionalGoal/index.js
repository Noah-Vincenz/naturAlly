import React, {useState} from 'react';
import {
  SafeAreaView,
  Text,
  Image,
  View,
  TouchableOpacity,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import Inputfield from '../../components/Inputfield';
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
} from 'resources/styles/typography';
import {useTranslation} from 'react-i18next';
import {useSelector, useDispatch} from 'react-redux';
import {FONT_FAMILY_NETTO_PRO} from 'resources/styles/fontfamily';
import CalendarPicker from 'react-native-calendar-picker';
import Toast from 'react-native-toast-message';
import {getAsyncStorage, setAsyncStorage} from 'src/util/StorageHelper.js';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import moment from 'moment';
import {getStyles} from './style';
import Button from '../../components/Button';
import {formatAmount} from 'src/util/HelperFunctions';
import {calculateGoalSuggestions} from '../util/GoalsCalculationUtil';
import {getRandomNumber} from '../../../util/RandomGenerator';
import {FONT_SIZE_SMALL_15} from '../../../resources/styles/typography';

const getValueTextInputChange = numberAsText => {
  let numberWithoutCommas = numberAsText.split(',').join('');
  return formatAmount(numberWithoutCommas);
};

export const AdditionalGoal = ({navigation, route}) => {
  const displayGoalValue =
    route.params && route.params.displayGoalValue
      ? route.params.displayGoalValue
      : false;
  const myMomentObject =
    displayGoalValue && displayGoalValue.goalDate
      ? moment(displayGoalValue.goalDate, 'DD-MM-YYYY')
      : null;

  const [select, setSelect] = useState(0);
  const [selectedStartDate, setSelectedStartDate] = useState(myMomentObject);
  const [selectedDate, setSelectedDate] = useState(
    displayGoalValue && displayGoalValue.goalDate
      ? displayGoalValue.goalDate
      : null,
  );
  const [showCalender, setShowCalender] = useState(false);
  const [dateTextColor, setDateTextColor] = useState(false);
  const [iconColor, setIconColor] = useState(false);
  const [goalName, setGoalName] = useState(
    displayGoalValue && displayGoalValue.goalName
      ? displayGoalValue.goalName
      : '',
  );
  const [description, setDescription] = useState(
    displayGoalValue && displayGoalValue.goalDescription
      ? displayGoalValue.goalDescription
      : '',
  );
  const [goalAmount, setGoalAmount] = useState(
    displayGoalValue && displayGoalValue.goalAmount
      ? displayGoalValue.goalAmount
      : '',
  );
  const [monthlySavingsRate, setMonthlySavingsRate] = useState(
    displayGoalValue && displayGoalValue.goalMonthlySavingsRate
      ? displayGoalValue.goalMonthlySavingsRate
      : '',
  );
  const theme = useSelector(state => state.ThemeReducer.theme);
  const themeColor = useSelector(state => state.ThemeReducer.color);

  const dispatchColor = useDispatch();

  const {t} = useTranslation();
  const styles = getStyles(theme);

  const onDateChange = date => {
    const formattedDate = moment(date).format('DD/MM/YYYY');
    setSelectedDate(formattedDate);
    setSelectedStartDate(date);
    setShowCalender(false);
  };

  const handleSubmit = () => {
    if (!selectedDate) {
      Toast.show({
        type: 'customToast',
        text1: 'Please select a goal date',
      });
      return false;
    } else if (goalName === '') {
      Toast.show({
        type: 'customToast',
        text1: 'Goal name cannot be empty',
      });
      return false;
    } else if (description === '') {
      Toast.show({
        type: 'customToast',
        text1: 'Description cannot be empty',
      });
      return false;
    } else if (goalAmount === '') {
      Toast.show({
        type: 'customToast',
        text1: 'Goal amount cannot be empty',
      });
      return false;
    } else if (monthlySavingsRate === '') {
      Toast.show({
        type: 'customToast',
        text1: 'Monthly savings rate cannot be empty',
      });
      return false;
    } else {
      // retrieve currently saved additional goals list
      getAsyncStorage('additionalGoals').then(additionalGoalsFromStorage => {
        getAsyncStorage('User_data').then(userData => {
          // create new goal object to be stored
          const id = 'id' + getRandomNumber().toString(16).slice(2);
          const newGoal = {
            goalId:
              displayGoalValue && displayGoalValue.goalId
                ? displayGoalValue.goalId
                : id,
            goalName: goalName,
            goalDescription: description,
            goalDate: selectedDate,
            goalAmount: goalAmount,
            goalMonthlySavingsRate: monthlySavingsRate,
            loginEmail: userData && userData.email ? userData.email : '',
          };
          console.debug('new additional goal.goalAmount', goalAmount);
          // append to current additional goals list or create new single item list if empty
          var currentAdditionalGoals;
          if (!displayGoalValue) {
            if (additionalGoalsFromStorage == null) {
              currentAdditionalGoals = [newGoal];
            } else {
              let additionalGoalsParsed = JSON.parse(
                additionalGoalsFromStorage,
              );
              let tempData = []; // Make a new array
              tempData = [...additionalGoalsParsed]; // Copy elements if array is not null
              tempData.push(newGoal);
              currentAdditionalGoals = tempData; // need to use JSON.parse because AsyncStorage only accepts strings
            }
          } else {
            let additionalGoalsParsed = JSON.parse(additionalGoalsFromStorage);
            let tempData = []; // Make a new array
            tempData = [...additionalGoalsParsed]; // Copy elements if array is not null
            const editIndex = tempData.findIndex(
              item => item.goalId === displayGoalValue.goalId,
            );
            tempData[editIndex] = newGoal;
            currentAdditionalGoals = tempData;
          }
          setAsyncStorage(
            'additionalGoals',
            JSON.stringify(currentAdditionalGoals),
          ) // need to use JSON.stringify because AsyncStorage only accepts strings
            .then(_ => {
              return calculateGoalSuggestions(t).then(_ => {
                console.log('Completed goals calculation, navigating to Goals');
                // Alert.alert('Goal created successfully.', ' ')
                // navigation.navigate(t('Goals.Screens.Goals'));
              });
            });
        });
        navigation.navigate(t('Goals.Screens.Goals'));
      });
    }
  };

  const handlePressCalender = () => {
    setShowCalender(true);
    setDateTextColor(true);
    setIconColor(true);
  };

  const dateActiveIcon = require('resources/img/date-active-pink.png');
  const pastCodeActiveIcon = require('resources/img/post-code-active-pink.png');
  const leftArrowActiveIcon = require('resources/img/left-arrow-pink.png');
  const rightArrowActiveIcon = require('resources/img/right-arrow-pink.png');

  const startDate = selectedDate ? selectedDate.toString() : '';
  return (
    <SafeAreaView style={styles.safeArea} testID="@AdditionalGoalScreen">
      <ScrollView>
        <View style={styles.inputContainer}>
          <Inputfield
            testID="@InputName"
            style={styles.inputStyle}
            themeColor={theme.RED_MARS}
            borderColorProp={theme.RED_MARS}
            value={goalName}
            onChangeText={val => setGoalName(val)}
            onFocusdata={val => console.log(val)}
            autoCapitalize="none"
            labelText={t('Goals.AdditionalGoal.goalNamePlaceholder')}
          />
        </View>
        <View style={styles.inputContainer}>
          <Inputfield
            testID="@InputDes"
            style={styles.inputStyle}
            themeColor={theme.RED_MARS}
            borderColorProp={theme.RED_MARS}
            value={description}
            onChangeText={val => setDescription(val)}
            onFocusdata={val => console.log(val)}
            autoCapitalize="none"
            labelText={t('Goals.AdditionalGoal.descriptionPlaceholder')}
          />
        </View>
        <View style={styles.calenderInputContainer}>
          <TouchableOpacity
            testID="@Button"
            onPress={handlePressCalender}
            style={[
              styles.calenderInputContainer1,
              dateTextColor || displayGoalValue
                ? {borderColor: theme.RED_MARS}
                : {borderColor: theme.PRIMARY_BORDER_COLOR},
            ]}>
            <View style={{justifyContent: 'center'}} testID="@SelectedDay">
              <Text
                style={{
                  color:
                    dateTextColor || displayGoalValue
                      ? theme.RED_MARS
                      : theme.PRIMARY_BORDER_COLOR,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                  fontSize: FONT_SIZE_SMALL_15,
                  marginLeft: wp('1%'),
                }}>
                {selectedDate
                  ? selectedDate
                  : t('Goals.AdditionalGoal.goalDatePlaceholder')}
              </Text>
            </View>
            <View
              style={{
                justifyContent: 'center',
                paddingBottom: Platform.OS === 'ios' ? hp('0.5%') : 0,
              }}>
              <Image
                testID="@Image"
                source={
                  iconColor || displayGoalValue
                    ? dateActiveIcon
                    : require('resources/img/date-inactive.png')
                }
                style={{
                  width: wp('6%'),
                  height: wp('6%'),
                }}
              />
            </View>
          </TouchableOpacity>
        </View>
        {showCalender ? (
          <View style={styles.calenderContainer}>
            <CalendarPicker
              onDateChange={onDateChange}
              selectedDayColor={theme.RED_MARS}
              selectedDayTextColor={
                themeColor === theme.RED_MARS
                  ? theme.TEXT_COLOR_FOR_YELLOW_BUTTON
                  : theme.WHITE_DARK
              }
              todayBackgroundColor={'transparent'}
              selectedStartDate={selectedStartDate}
              textStyle={{
                color: theme.PRIMARY_TEXT_COLOR,
                fontFamily: FONT_FAMILY_NETTO_PRO,
              }}
              width={wp('90%')}
              weekdays={['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']}
              previousComponent={
                <Image
                  source={leftArrowActiveIcon}
                  style={{
                    width: 28,
                    height: 28,
                    marginLeft: wp('10%'),
                  }}
                />
              }
              dayLabelsWrapper={{
                borderTopWidth: 0,
                borderBottomWidth: 0,
              }}
              monthTitleStyle={{
                fontFamily: FONT_FAMILY_NETTO_PRO,
                fontSize: FONT_SIZE_SMALL,
              }}
              yearTitleStyle={{
                fontFamily: FONT_FAMILY_NETTO_PRO,
                fontSize: FONT_SIZE_SMALL,
              }}
              nextComponent={
                <Image
                  source={rightArrowActiveIcon}
                  style={{
                    width: 28,
                    height: 28,
                    marginRight: wp('10%'),
                  }}
                />
              }
            />
          </View>
        ) : null}
        <View style={styles.inputParagraphContainer}>
          <Text style={styles.inputParagraphText}>
            {t('Goals.AdditionalGoal.goalDateExplanation')}
          </Text>
        </View>
        <View style={styles.inputContainer}>
          <Inputfield
            style={styles.inputStyle}
            themeColor={theme.RED_MARS}
            borderColorProp={theme.RED_MARS}
            labelText={t('Goals.AdditionalGoal.goalAmountPlaceholder')}
            value={
              goalAmount ? getValueTextInputChange(goalAmount.toString()) : ''
            }
            // value={
            //   goalAmount ? goalAmount.toString() : ''
            // }
            onChangeText={val => {
              const newGoalAmount = getValueTextInputChange(val.toString());
              setGoalAmount(newGoalAmount);
              if (newGoalAmount === '') {
                setMonthlySavingsRate('');
              } else if (
                newGoalAmount !== null &&
                newGoalAmount !== '' &&
                selectedDate !== null &&
                selectedDate !== ''
              ) {
                const monthsUntilGoal = calculateMonthsUntilGoal(selectedDate);
                const monthlySavingsRt =
                  parseInt(newGoalAmount.replace(/,/g, ''), 10) /
                  monthsUntilGoal;
                setMonthlySavingsRate(Number(monthlySavingsRt).toFixed(2));
              }
            }}
            onFocusdata={val => console.log(val)}
            autoCapitalize="none"
            keyboardType={'numeric'}
          />
        </View>
        <View style={styles.inputContainer}>
          <Inputfield
            disabled={true}
            style={styles.inputStyle}
            themeColor={theme.RED_MARS}
            borderColorProp={theme.RED_MARS}
            labelText={t('Goals.AdditionalGoal.monthlySavingsRatePlaceholder')}
            value={
              monthlySavingsRate !== null && monthlySavingsRate !== ''
                ? getValueTextInputChange(
                    Number(monthlySavingsRate).toFixed(2).toString(),
                  )
                : ''
            }
            onFocusdata={val => console.log(val)}
            autoCapitalize="none"
            keyboardType={'numeric'}
          />
        </View>
        <View style={styles.inputParagraphContainer}>
          <Text style={styles.inputParagraphText}>
            {t('Goals.AdditionalGoal.monthlySavingsRateExplanation')}
            {`${formatAmount(
              ((monthlySavingsRate.toString().replace(/,/g, '') * 12) / 365).toFixed(2),
            )}`}
            €
          </Text>
        </View>
        <View style={styles.buttonContainer} testID="@ActionButton">
          <Button
            backgroundColor={theme.RED_MARS}
            btnTitle={
              !displayGoalValue
                ? t('create').toUpperCase()
                : t('update').toUpperCase()
            }
            navigation={navigation}
            onPressData={() => handleSubmit()}
            btnTextColor={theme.PRIMARY_TEXT_COLOR}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const calculateMonthsUntilGoal = goalDate => {
  const [day, month, year] = goalDate.split('/');
  const goalDateAsDateObject = new Date(
    Date.UTC(parseInt(year, 10), parseInt(month, 10) - 1, parseInt(day, 10)),
  );
  var today = new Date();
  var months;
  months = (goalDateAsDateObject.getFullYear() - today.getFullYear()) * 12;
  months -= today.getMonth();
  months += goalDateAsDateObject.getMonth();
  return months <= 0 ? 0 : months;
};
