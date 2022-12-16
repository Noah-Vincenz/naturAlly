import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FlatList,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/dist/FontAwesome';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import StepIndicator from 'react-native-step-indicator';
import { useSelector } from 'react-redux';
import {
  deleteESGProfileAnswer,
  fetchESGAnswerFromQuestionNumber,
  getAllESGProfileAnswer,
  insertESGProfileAnswer,
} from '../../database/DatabaseConfig';
import { RadioButtonWithTextNew } from '../../model/RadioButtons';
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_SMALL_15,
} from 'resources/styles/typography';
import {
  questionFourOptions,
  questionOneOptions,
  questionThreeOptions,
  questionTwoOptions,
  weightingsDict,
} from './util/EsgProfilingQuestionsData';
import { WHITE, STEPPER_GRAY } from 'resources/styles/colours';
import { MyAppBar } from '../../components/MyAppBar';
import { setAsyncStorage } from '../../util/StorageHelper';
import { FONT_FAMILY_NETTO_PRO } from 'resources/styles/fontfamily';

export function ImpactProfileScreen({ navigation }) {
  const [questionOnePoints, setQuestionOnePoints] = useState(0);
  const [questionOneOptionsList, setQuestionOneOptionsList] =
    useState(questionOneOptions);
  const [questionTwoPoints, setQuestionTwoPoints] = useState(null);
  const [questionTwoOptionsList, setQuestionTwoOptionsList] =
    useState(questionTwoOptions);
  const [questionThreePoints, setQuestionThreePoints] = useState(0);
  const [questionThreeOptionsList, setQuestionThreeOptionsList] =
    useState(questionThreeOptions);
  const [questionFourPoints, setQuestionFourPoints] = useState(null);
  const [questionFourOptionsList, setQuestionFourOptionsList] =
    useState(questionFourOptions);
  const [doneDisabled, setDoneDisabled] = useState(true);
  const [overallPoints, setOverallPoints] = useState(0);
  const { t } = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const listArray = [1, 2, 3, 4];
  const [stepperCurrentIndex, setStepperCurrentIndex] = useState(0);
  const customStyles = {
    stepIndicatorSize: 20,
    currentStepIndicatorSize: 20,
    separatorStrokeWidth: 2,
    currentStepStrokeWidth: 4,
    stepStrokeCurrentColor: theme.BLUE_EARTH,
    stepStrokeWidth: 2,
    separatorStrokeFinishedWidth: 4,
    stepStrokeFinishedColor: theme.BLUE_EARTH,
    stepStrokeUnFinishedColor: STEPPER_GRAY,
    separatorFinishedColor: theme.BLUE_EARTH,
    separatorUnFinishedColor: STEPPER_GRAY,
    stepIndicatorFinishedColor: theme.BLUE_EARTH,
    stepIndicatorUnFinishedColor: WHITE,
    stepIndicatorCurrentColor: WHITE,
    stepIndicatorLabelFontSize: 13,
    currentStepIndicatorLabelFontSize: 15,
    stepIndicatorLabelCurrentColor: 'aqua',
    stepIndicatorLabelFinishedColor: WHITE,
    stepIndicatorLabelUnFinishedColor: STEPPER_GRAY,
    labelColor: theme.PRIMARY_BACKGROUND_COLOR,
    labelSize: 12,
    currentStepLabelColor: theme.BLUE_EARTH,
  };
  const flatListRef = useRef();
  const [allAnswers, setAllAnswers] = useState(getAllESGProfileAnswer());

  // updating state is done asynchronously
  // this function gets triggered whenever one of the dependencies in the square brackets gets changed
  useEffect(() => {
    callFetchSavedAnswers();
    // ensure that points per question (number of selected options) are not set to 0 when the screen is reloaded but options are selected
    // from previous load
    setQuestionOnePoints(
      questionOneOptions.filter(option => option.selected).length,
    );
    setQuestionThreePoints(
      questionThreeOptions.filter(option => option.selected).length,
    );

    setDoneDisabled(questionTwoPoints == null || questionFourPoints == null);
    if (questionTwoPoints != null && questionFourPoints != null) {
      setOverallPoints(
        questionOnePoints +
          questionTwoPoints +
          questionThreePoints +
          questionFourPoints,
      );
    }
  }, [
    questionOnePoints,
    questionTwoPoints,
    questionThreePoints,
    questionFourPoints,
  ]);

  const callFetchSavedAnswers = async () => {
    let data = getAllESGProfileAnswer();
    console.log('@@MainList', data.length);
    setAllAnswers(data);
    setUpAnswersOfAllQuestions();
  };

  const setUpAnswersOfAllQuestions = () => {
    for (let i = 0; i < allAnswers.length; i++) {
      const element = allAnswers[i];
      checkAndUpdateDataOfRadioList(element);
    }
    checkAndUpdateDataOfMultiSelectRadioList();
  };

  const checkAndUpdateDataOfMultiSelectRadioList = () => {
    let updateStateOne = updateMultiSelect(questionOneOptionsList, 1);
    setQuestionOneOptionsList(updateStateOne);
    let updateStateThree = updateMultiSelect(questionThreeOptionsList, 3);
    setQuestionThreeOptionsList(updateStateThree);
  };

  const checkAndUpdateDataOfRadioList = element => {
    if (element.questionNumber === 2) {
      let updateStateTwo = updateOptionsState(questionTwoOptionsList, element);
      setQuestionTwoOptionsList(updateStateTwo);
      setQuestionTwoPoints(element.points);
    } else if (element.questionNumber === 4) {
      let updateStateFour = updateOptionsState(
        questionFourOptionsList,
        element,
      );
      setQuestionFourOptionsList(updateStateFour);
      setQuestionFourPoints(element.points);
    }
  };

  const setupInsertData = ({ questionId, item }) => {
    const riskAnswerObject = {
      id: generateUpcomingId(),
      questionNumber: questionId,
      optionId: item.id,
      optionName: item.name,
      points: item.points,
    };

    try {
      insertESGProfileAnswer(riskAnswerObject);
    } catch (error) {
      console.error(`${error}`);
    }
  };

  const updateMultiSelect = (optionList, questionId) => {
    let answersList = fetchESGAnswerFromQuestionNumber(questionId);

    let returnList = [];
    if (answersList.length > 0) {
      for (let i = 0; i < optionList.length; i++) {
        const element = optionList[i];
        if (checkIfDataIsTrue(answersList, element)) {
          element.selected = true;
        } else {
          element.selected = false;
        }
        returnList.push(element);
      }
    } else {
      for (let i = 0; i < optionList.length; i++) {
        const element = optionList[i];
        element.selected = false;
        returnList.push(element);
      }
    }
    if (questionId === 1) {
      let finalPoints = 0;
      if (questionOnePoints < 5) {
        finalPoints = questionOnePoints + 1;
      }
      setQuestionOnePoints(finalPoints);
    } else if (questionId === 3) {
      let finalPoints = 0;
      if (questionThreePoints < 5) {
        finalPoints = questionThreePoints + 1;
      }
      setQuestionThreePoints(finalPoints);
    }

    return returnList;
  };

  const checkIfDataIsTrue = (returnList, answerItem) => {
    for (let j = 0; j < returnList.length; j++) {
      const elementIn = returnList[j];
      if (elementIn.optionId === answerItem.id) {
        return true;
      }
    }
    return false;
  };
  const updateOptionsState = (optionList, element) => {
    return optionList.map(it =>
      it.id === element.optionId
        ? { ...it, selected: true }
        : { ...it, selected: false },
    );
  };

  const generateUpcomingId = () => {
    let data = getAllESGProfileAnswer();
    if (data.length === 0) {
      return 1;
    } else {
      let tempData = data[data.length - 1];
      let newId = tempData.id + 1;
      return newId;
    }
  };

  const updateMultiSelectListStates = (item, optionList) => {
    let returnList = [];
    for (let i = 0; i < optionList.length; i++) {
      const element = optionList[i];
      if (element.id === item.id) {
        if (item.selected) {
          element.selected = false;
        } else {
          element.selected = true;
        }
      }
      returnList.push(element);
    }
    return returnList;
  };

  // ESG Kategorien Fragen
  const onMultiSelectionRadioBtnClick = (
    item,
    setPoints,
    currentPoints,
    maxPoints,
    optionList,
    setOptionList,
    questionId,
  ) => {
    if (item.selected) {
      item.selected = false;
      setPoints(currentPoints - 1);
      setupInsertDataForMultiSelect({
        questionId: questionId,
        item: item,
        selected: false,
      });
      let updatedOptionList = updateMultiSelectListStates(item, optionList);
      setOptionList(updatedOptionList);
    } else if (currentPoints < maxPoints) {
      item.selected = true;
      setPoints(currentPoints + 1);
      setupInsertDataForMultiSelect({
        questionId: questionId,
        item: item,
        selected: true,
      });
      let updatedOptionList = updateMultiSelectListStates(item, optionList);
      setOptionList(updatedOptionList);
    }
  };

  const setupInsertDataForMultiSelect = ({ questionId, item, selected }) => {
    const riskAnswerObject = {
      id: generateUpcomingId(),
      questionNumber: questionId,
      optionId: item.id,
      optionName: item.name,
      points: 1,
    };

    if (!selected) {
      console.log('@@inMultiSelectSelected Delete');
      deleteESGProfileAnswer(questionId, item.id);
    } else {
      console.log('@@inMultiSelectUnSelected');
      insertESGProfileAnswer(riskAnswerObject);
    }
  };

  const onSingleSelectionRadioBtnClick = (item, list, setList, setPoints) => {
    let updatedState = list.map(it =>
      it.id === item.id
        ? { ...it, selected: true }
        : { ...it, selected: false },
    );
    setList(updatedState);
    setPoints(item.points);
  };

  const calculatePortfolio = overallPoints => {
    var countsDict = {};
    questionOneOptions.concat(questionThreeOptions).forEach(option => {
      if (option.selected) {
        option.categories.forEach(category => {
          if (countsDict[category] == null) {
            countsDict[category] = 1;
          } else {
            countsDict[category] = countsDict[category] + 1;
          }
        });
      }
    });
    var sumOfWeightings = 0;
    console.log(countsDict);
    for (const [key, value] of Object.entries(countsDict)) {
      countsDict[key] = value * weightingsDict[key]; // replace count value with count * weighting
      sumOfWeightings = sumOfWeightings + countsDict[key]; // update sum
    }
    console.log(countsDict);
    for (const [key] of Object.entries(countsDict)) {
      countsDict[key] = (countsDict[key] * 100) / sumOfWeightings; // replace count value with 100% amount
    }
    console.log(countsDict);
    var portfolioList = [];
    for (const [key, value] of Object.entries(countsDict)) {
      portfolioList.push({
        name: key,
        amount: value,
      });
    }

    return portfolioList;
  };
  const generateKey = pre => {
    return `${pre}_${new Date().getTime()}`;
  };

  const renderItem = ({ item }) => {
    return (
      <View style={styles.questionsContainer} key={`${item}`}>
        <ScrollView key={generateKey(`scroll${item}`)}>
          <View style={styles.subContainer}>
            <Text style={styles.whiteTextStyle}>
              {t('Profile.ESG.sustainability_profile')}
            </Text>
            <View style={styles.stepperContainer}>
              <StepIndicator
                customStyles={customStyles}
                // labels={labels}
                renderStepIndicator={renderStepIndicator}
                currentPosition={stepperCurrentIndex}
                direction="horizontal"
                stepCount={listArray.length}
              />
            </View>
          </View>

          {renderTitle(item)}
          <View
            key={generateKey(`scrollView${item}`)}
            style={styles.modalContainer}>
            {renderOptionsList(item)}
          </View>
          <View style={styles.buttonContainer}>
            {stepperCurrentIndex === 0 ? (
              <View
                style={[
                  styles.nextButtonViewStyle,
                  { backgroundColor: 'translucent' },
                ]}
              />
            ) : (
              <TouchableOpacity
                onPress={() => {
                  scrollFlatListToPosition(stepperCurrentIndex - 1);
                }}
                style={styles.backButtonViewStyle}>
                <Text style={styles.nextButtonTextStyle}>
                  {t('Profile.ESG.backBTN')}
                </Text>
              </TouchableOpacity>
            )}
            {stepperCurrentIndex === listArray.length - 1 ? (
              <TouchableOpacity
                onPress={() => {
                  var portfolioList = calculatePortfolio(overallPoints);
                  scrollFlatListToPosition(0);
                  navigation.navigate('ImpactScreen', {
                    esgScore: overallPoints,
                    portfolioList: portfolioList,
                  });
                }}
                style={[styles.nextButtonViewStyle, { marginLeft: wp('2%') }]}>
                <Text style={styles.nextButtonTextStyle}>
                  {t('Profile.ESG.saveBTN')}
                </Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={() => {
                  scrollFlatListToPosition(stepperCurrentIndex + 1);
                }}
                style={[styles.nextButtonViewStyle, { marginLeft: wp('2%') }]}>
                <Text style={styles.nextButtonTextStyle}>
                  {t('Profile.ESG.nextBTN')}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </View>
    );
  };

  const renderOptionsList = optionsItem => {
    switch (optionsItem) {
      case 1:
        return questionOneOptionsList.map((item, index) => (
          <View
            key={generateKey(`renderOptions1${item}${optionsItem}${index}`)}>
            {index !== 0 ? <View style={styles.lineStyle} /> : <View />}
            <RadioButtonWithTextNew
              id={`${optionsItem}${item.id}`}
              onPress={() => {
                onMultiSelectionRadioBtnClick(
                  item,
                  setQuestionOnePoints,
                  questionOnePoints,
                  5,
                  questionOneOptionsList,
                  setQuestionOneOptionsList,
                  1,
                );
              }}
              selected={item.selected}
              key={item.id}>
              {t(`Profile.ESG.Question1.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));

      case 2:
        return questionTwoOptionsList.map((item, index) => (
          <View
            key={generateKey(`renderOptions2${item}${optionsItem}${index}`)}>
            {index !== 0 ? <View style={styles.lineStyle} /> : <View />}
            <RadioButtonWithTextNew
              id={`${optionsItem}${item.id}`}
              onPress={() => {
                onSingleSelectionRadioBtnClick(
                  item,
                  questionTwoOptionsList,
                  setQuestionTwoOptionsList,
                  setQuestionTwoPoints,
                );
                setupInsertData({ questionId: 2, item: item });
              }}
              selected={item.selected}
              key={item.id}>
              {t(`Profile.ESG.Question2.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));
      case 3:
        return questionThreeOptionsList.map((item, index) => (
          <View
            key={generateKey(`renderOptions3${item}${optionsItem}${index}`)}>
            {index !== 0 ? <View style={styles.lineStyle} /> : <View />}
            <RadioButtonWithTextNew
              id={`${optionsItem}${item.id}`}
              onPress={() => {
                // onMultiSelectionRadioBtnClick(
                //   item,
                //   setQuestionThreePoints,
                //   questionThreePoints,
                //   7,
                //   questionThreeOptionsList,
                //   setQuestionThreeOptionsList,
                // );
                onMultiSelectionRadioBtnClick(
                  item,
                  setQuestionThreePoints,
                  questionThreePoints,
                  7,
                  questionThreeOptionsList,
                  setQuestionThreeOptionsList,
                  3,
                );
                // setupInsertData({
                //   questionId: 3,
                //   item: item,
                //   maxPoint: 7,
                //   currentPoint: questionThreePoints,
                // });
              }}
              selected={item.selected}
              key={item.id}>
              {t(`Profile.ESG.Question3.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));
      case 4:
        return questionFourOptionsList.map((item, index) => (
          <View
            key={generateKey(`renderOptions4${item}${optionsItem}${index}`)}>
            {index !== 0 ? <View style={styles.lineStyle} /> : <View />}
            <RadioButtonWithTextNew
              id={`${optionsItem}${item.id}`}
              onPress={() => {
                onSingleSelectionRadioBtnClick(
                  item,
                  questionFourOptionsList,
                  setQuestionFourOptionsList,
                  setQuestionFourPoints,
                );
                setupInsertData({ questionId: 4, item: item });
              }}
              selected={item.selected}
              key={item.id}>
              {t(`Profile.ESG.Question4.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));

      default:
        return <View />;
    }
  };
  const renderTitle = item => {
    const key = `Profile.ESG.Question${item}.q`;

    return (
      <Text
        key={generateKey(`renderTitle${item}`)}
        style={styles.questionTextStyle}>
        {t(key)}
      </Text>
    );
  };

  const onViewableItemsChanged = useRef(({ viewableItems, changed }) => {
    if (changed && changed.length > 0) {
      setStepperCurrentIndex(changed[0].index);
    }
  });

  const viewabilityConfig = {
    viewAreaCoveragePercentThreshold: 50,
    waitForInteraction: false,
  };

  const scrollFlatListToPosition = position => {
    setStepperCurrentIndex(position);
    if (flatListRef.current) {
      flatListRef.current.scrollToIndex({ animated: true, index: position });
    }
  };

  const getStepIndicatorIconConfig = ({ position, stepStatus }) => {
    const iconConfig = {
      name: 'check',
      color: stepStatus === 'finished' ? theme.WHITE : theme.BLUE_EARTH,
      size: 10,
    };

    return iconConfig;
  };

  const renderStepIndicator = (params: any) => (
    <Icon {...getStepIndicatorIconConfig(params)} />
  );

  return (
    <SafeAreaView style={{ flex: 1 }} testID='@ImpactProfileScreen'>
      <View style={styles.container} testID='@ImpactProfile'>
        <MyAppBar
          imageLeftStyle={{ width: wp('12%') }}
          titleName={t('Profile.ESG.header')}
          titleNameStyle={styles.headerTextStyle}
          leftImage={require('../../resources/img/ic-back.png')}
          onLeftImagePress={() => navigation.goBack()}
          rightFirstImage={require('../../resources/img/ic-chat.png')}
        />
        <View testID='@FlatList'>
          <FlatList
            ref={flatListRef}
            style={styles.flatListStyle}
            persistentScrollbar={false}
            onViewableItemsChanged={onViewableItemsChanged.current}
            viewabilityConfig={viewabilityConfig}
            horizontal={true}
            scrollEventThrottle={0}
            pagingEnabled={true}
            scrollEnabled={false}
            data={listArray}
            renderItem={renderItem}
          />
        </View>
      </View>
    </SafeAreaView>
    // <TouchableOpacity style={doneDisabled ? styles.doneButtonDisabled : styles.doneButtonEnabled} disabled={doneDisabled} onPress={() =>}>
    //   <Text style={doneDisabled ? styles.doneButtonDisabledText : styles.doneButtonEnabledText}>{t("Profile.DoneBTN")}</Text>
    // </TouchableOpacity>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
    },

    radioButton: {
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
    },

    subContainer: {
      padding: wp('3.5%'),
    },
    whiteTextStyle: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL_15,
      marginVertical: hp('0.5%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    subHeaderTextStyle: {
      color: theme.SECONDARY_TEXT_COLOR,
    },
    modalContainer: {
      borderRadius: 10,
      borderColor: theme.SECONDARY_TEXT_COLOR,
      backgroundColor: theme.RADIO_BUTTON_BACKGROUND_COLOR,
      padding: wp('1%'),
    },
    backButtonViewStyle: {
      flex: 1,
      borderRadius: 8,
      alignItems: 'center',
      backgroundColor: theme.LIGHT_BUTTON_COLOR,
      padding: wp('3.5%'),
      marginVertical: hp('1.8%'),
    },
    lineStyle: {
      alignSelf: 'center',
      height: 2,
      width: '96%',
      backgroundColor: theme.RADIO_BUTTON_LINE_COLOR,
    },
    nextButtonViewStyle: {
      flex: 1,
      borderRadius: 8,
      alignItems: 'center',
      backgroundColor: theme.BLUE_EARTH,
      padding: wp('3.5%'),
      marginVertical: hp('1.8%'),
    },
    nextButtonTextStyle: {
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
      textTransform: 'uppercase',
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    questionsContainer: {
      width: wp('96%'),
    },
    questionTextStyle: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL_15,
      marginVertical: hp('0.8%'),
      padding: wp('1.5%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    buttonContainer: {
      flexDirection: 'row',
      width: wp('95%'),
      alignSelf: 'center',
    },
    flatListStyle: {
      marginHorizontal: wp('2%'),
      paddingBottom: hp('10%'),
      flexGrow:1,
    },
    stepperContainer: {
      marginVertical: hp('1.8%'),
      width: wp('95%'),
    },
    headerTextStyle: {
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
    },
  });
