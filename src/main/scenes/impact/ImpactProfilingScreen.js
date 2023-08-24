import React, {useEffect, useMemo, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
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
import {useDispatch, useSelector} from 'react-redux';
import {
  deleteESGProfileAnswer,
  fetchESGAnswerFromQuestionNumber,
  getAllESGProfileAnswer,
  insertESGProfileAnswerFromDb,
  insertESGProfileAnswer,
} from '../../database/DatabaseConfig';
import {RadioButtonWithTextNew} from '../../model/RadioButtons';
import {FONT_SIZE_SMALL_15} from 'resources/styles/typography';
import {
  questionFourOptions,
  questionOneOptions,
  questionThreeOptions,
  questionTwoOptions,
  weightingsDict,
} from '../profile/util/EsgProfilingQuestionsData';
import {STEPPER_GRAY, WHITE} from 'resources/styles/colours';
import {MyAppBar} from '../../components/MyAppBar';
import {FONT_FAMILY_NETTO_PRO} from 'resources/styles/fontfamily';
import {updateUserDetailsAction} from '../../state/user/action-creator';

export function ImpactProfilingScreen({route, navigation}) {
  const [questionOnePoints, setQuestionOnePoints] = useState(null);
  const [questionOneOptionsList, setQuestionOneOptionsList] =
    useState(questionOneOptions);
  const [questionOneNextDisabled, setQuestionOneNextDisabled] = useState(true);
  const [questionTwoPoints, setQuestionTwoPoints] = useState(null);
  const [questionTwoOptionsList, setQuestionTwoOptionsList] =
    useState(questionTwoOptions);
  const [questionTwoNextDisabled, setQuestionTwoNextDisabled] = useState(true);
  const [questionThreePoints, setQuestionThreePoints] = useState(null);
  const [questionThreeOptionsList, setQuestionThreeOptionsList] =
    useState(questionThreeOptions);
  const [questionThreeNextDisabled, setQuestionThreeNextDisabled] =
    useState(true);
  const [questionFourPoints, setQuestionFourPoints] = useState(null);
  const [questionFourOptionsList, setQuestionFourOptionsList] =
    useState(questionFourOptions);
  const [questionFourNextDisabled, setQuestionFourNextDisabled] =
    useState(true);
  const [overallPoints, setOverallPoints] = useState(0);
  const dispatch = useDispatch();
  const {t} = useTranslation();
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
  const {userEarthSection} = route.params;

  const [allAnswers, setAllAnswers] = useState(
    userEarthSection.sustainabilityProfileAssessment
      ? userEarthSection.sustainabilityProfileAssessment
      : [],
  );

  const setupAndInsertData = ({questionId, item}) => {
    const esgAnswerObject = {
      id: item.id,
      questionNumber: questionId,
      optionId: item.id,
      optionName: item.name,
      points: item.points,
    };
    if (!item.selected) {
      deleteESGProfileAnswer(questionId, item.id);
    } else {
      insertESGProfileAnswer(esgAnswerObject);
    }
  };

  const callFetchSavedAnswers = async () => {
    let data = getAllESGProfileAnswer();
    if (data && data.length > 0) {
      setAllAnswers(data);
    } else {
      // if no data in realm storage we will use DB data
      if (userEarthSection.sustainabilityProfileAssessment) {
        // if DB data is present then 1) copy all the data into realm 1 by 1 and 2) set the data state to be this data
        userEarthSection.sustainabilityProfileAssessment.forEach(elem => {
          insertESGProfileAnswerFromDb(elem);
        });
        setAllAnswers(userEarthSection.sustainabilityProfileAssessment);
      } else {
        setAllAnswers([]);
      }
    }
    setUpSelectionsOfAllQuestions();
  };

  const setUpSelectionsOfAllQuestions = () => {
    for (let i = 0; i < allAnswers.length; i++) {
      const element = allAnswers[i];
      if (element.questionNumber === 1 || element.questionNumber === 3) {
        checkAndUpdateDataOfMultiSelectRadioList(element);
      } else {
        checkAndUpdateDataOfRadioList(element);
      }
    }
  };

  const checkAndUpdateDataOfMultiSelectRadioList = element => {
    if (element.questionNumber === 1) {
      let updateStateOne = updateMultiSelect(questionOneOptionsList, 1);
      setQuestionOneOptionsList(updateStateOne);
      setQuestionOnePoints(
        questionOneOptions.filter(option => option.selected).length,
      );
    } else if (element.questionNumber === 3) {
      let updateStateThree = updateMultiSelect(questionThreeOptionsList, 3);
      setQuestionThreeOptionsList(updateStateThree);
      setQuestionThreePoints(
        questionThreeOptions.filter(option => option.selected).length,
      );
    }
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

  const updateMultiSelect = (optionList, questionId) => {
    // let answersList = fetchESGAnswerFromQuestionNumber(questionId);
    let answersList = allAnswers.filter(
      answer => answer.questionNumber === questionId,
    );
    let returnList = [];
    if (answersList.length > 0) {
      for (let i = 0; i < optionList.length; i++) {
        const element = optionList[i];
        element.selected = getSelectedValueForMultiSelectRadioButton(
          answersList,
          element,
        );
        returnList.push(element);
      }
    } else {
      for (let i = 0; i < optionList.length; i++) {
        const element = optionList[i];
        element.selected = false;
        returnList.push(element);
      }
    }
    return returnList;
  };

  const getSelectedValueForMultiSelectRadioButton = (
    returnList,
    answerItem,
  ) => {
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
        ? {...it, selected: true}
        : {...it, selected: false},
    );
  };

  /**
   * Called when multi select radio button is pressed.
   */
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
      // if item is already selected
      let updatedState = optionList.map(it => {
        if (it.id === item.id) {
          it.selected = false;
        }
        return it;
      });
      setOptionList(updatedState);
      setPoints(currentPoints - 1);
      setupAndInsertDataForMultiSelect({
        questionId: questionId,
        item: item,
        selected: false,
      });
    } else if (currentPoints < maxPoints) {
      let updatedState = optionList.map(it => {
        if (it.id === item.id) {
          it.selected = true;
        }
        return it;
      });
      setOptionList(updatedState);
      setPoints(currentPoints + 1);
      setupAndInsertDataForMultiSelect({
        questionId: questionId,
        item: item,
        selected: true,
      });
    }
  };

  const setupAndInsertDataForMultiSelect = ({questionId, item, selected}) => {
    const esgAnswerObject = {
      id: item.id,
      questionNumber: questionId,
      optionId: item.id,
      optionName: item.name,
      points: 1,
    };

    if (!selected) {
      deleteESGProfileAnswer(questionId, item.id);
    } else {
      insertESGProfileAnswer(esgAnswerObject);
    }
  };

  const onSingleSelectionRadioBtnClick = (item, list, setList, setPoints) => {
    if (item.selected) {
      // if item is already selected
      let updatedState = list.map(it => {
        it.selected = false;
        return it;
      });
      setList(updatedState);
      setPoints(0);
    } else {
      let updatedState = list.map(it => {
        it.selected = it.id === item.id;
        return it;
      });
      setList(updatedState);
      setPoints(item.points);
    }
  };

  const calculatePortfolio = () => {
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
    let sumOfWeightings = 0;
    for (const [key, value] of Object.entries(countsDict)) {
      countsDict[key] = value * weightingsDict[key]; // replace count value with count * weighting
      sumOfWeightings = sumOfWeightings + countsDict[key]; // update sum
    }
    for (const [key] of Object.entries(countsDict)) {
      countsDict[key] = (countsDict[key] * 100) / sumOfWeightings; // replace count value with 100% amount
    }
    var portfolioList = [];
    for (const [key, value] of Object.entries(countsDict)) {
      portfolioList.push({
        name: key,
        amount: value,
      });
    }

    return portfolioList;
  };

  // updating state is done asynchronously
  // this function gets triggered whenever one of the dependencies in the square brackets gets changed
  useEffect(() => {
    callFetchSavedAnswers().then(r => {
      // ensure that points per question (number of selected options) are not set to 0 when the screen is reloaded but options are selected
      // from previous load
      let q1Selected = questionOneOptionsList.filter(
        option => option.selected,
      ).length;
      let q2Selected = questionTwoOptionsList.filter(
        option => option.selected,
      ).length;
      let q3Selected = questionThreeOptionsList.filter(
        option => option.selected,
      ).length;
      let q4Selected = questionFourOptionsList.filter(
        option => option.selected,
      ).length;

      if (q1Selected === 0) {
        setQuestionOneNextDisabled(true);
      } else {
        setQuestionOneNextDisabled(false);
      }
      if (q2Selected === 0) {
        setQuestionTwoNextDisabled(true);
      } else {
        setQuestionTwoNextDisabled(false);
      }
      if (q3Selected === 0) {
        setQuestionThreeNextDisabled(true);
      } else {
        setQuestionThreeNextDisabled(false);
      }
      if (q4Selected === 0) {
        setQuestionFourNextDisabled(true);
      } else {
        setQuestionFourNextDisabled(false);
      }
      setQuestionOnePoints(q1Selected);
      setQuestionThreePoints(q3Selected);

      if (
        questionOnePoints != null &&
        questionTwoPoints != null &&
        questionThreePoints != null &&
        questionFourPoints != null
      ) {
        setOverallPoints(
          questionOnePoints +
            questionTwoPoints +
            questionThreePoints +
            questionFourPoints,
        );
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    questionOnePoints,
    questionTwoPoints,
    questionThreePoints,
    questionFourPoints,
  ]);

  const generateKey = pre => {
    return `${pre}_${new Date().getTime()}`;
  };

  const renderItem = ({item}) => {
    return (
      <ScrollView style={styles.questionsContainer} key={`${item}`}>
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
              style={
                questionOneNextDisabled
                  ? [styles.nextButtonViewStyleDisabled, {marginLeft: 0, backgroundColor: 'translucent'}]
                  : [styles.nextButtonViewStyle, {marginLeft: 0, backgroundColor: 'translucent'}]
              }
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
          {stepperCurrentIndex === listArray.length - 1 ? ( // in final set of questions
            <TouchableOpacity
              disabled={questionFourNextDisabled}
              onPress={() => {
                const answersToBeSavedFromRealm = getAllESGProfileAnswer();
                userEarthSection.sustainabilityProfileAssessment =
                  answersToBeSavedFromRealm;
                let finalEsgScore;
                if (overallPoints < 9) {
                  finalEsgScore = 1;
                } else if (overallPoints < 17) {
                  finalEsgScore = 2;
                } else if (overallPoints < 25) {
                  finalEsgScore = 3;
                } else {
                  finalEsgScore = 4;
                }
                userEarthSection.sustainabilityProfileScore = finalEsgScore;
                userEarthSection.sustainabilityProfilePortfolioList =
                  calculatePortfolio(overallPoints);
                userEarthSection.sustainabilityProfileCompleted = true;
                dispatch(
                  updateUserDetailsAction(
                    {
                      earthSection: userEarthSection,
                    },
                    apiResponseStatus => {
                      if (apiResponseStatus && apiResponseStatus === 204) {
                        console.debug('Successfully updated user data from ImpactProfilingScreen');
                      } else {
                        console.debug('Failed to update user data from ImpactProfilingScreen');
                      }
                      scrollFlatListToPosition(0);
                      navigation.navigate('ImpactScreen', {
                        isSuccessModalVisible: true,
                      });
                    },
                  ),
                );
              }}
              style={
                (stepperCurrentIndex === 0 && questionOneNextDisabled) ||
                (stepperCurrentIndex === 1 && questionTwoNextDisabled) ||
                (stepperCurrentIndex === 2 && questionThreeNextDisabled) ||
                (stepperCurrentIndex === 3 && questionFourNextDisabled)
                  ? styles.nextButtonViewStyleDisabled
                  : styles.nextButtonViewStyle
              }>
              <Text style={styles.nextButtonTextStyle}>
                {t('Profile.ESG.saveBTN')}
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={() => {
                scrollFlatListToPosition(stepperCurrentIndex + 1);
              }}
              disabled={
                (stepperCurrentIndex === 0 && questionOneNextDisabled) ||
                (stepperCurrentIndex === 1 && questionTwoNextDisabled) ||
                (stepperCurrentIndex === 2 && questionThreeNextDisabled) ||
                (stepperCurrentIndex === 3 && questionFourNextDisabled)
              }
              style={
                (stepperCurrentIndex === 0 && questionOneNextDisabled) ||
                (stepperCurrentIndex === 1 && questionTwoNextDisabled) ||
                (stepperCurrentIndex === 2 && questionThreeNextDisabled) ||
                (stepperCurrentIndex === 3 && questionFourNextDisabled)
                  ? styles.nextButtonViewStyleDisabled
                  : styles.nextButtonViewStyle
              }>
              <Text style={styles.nextButtonTextStyle}>
                {t('Profile.ESG.nextBTN')}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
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
              colour="earth"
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
                setupAndInsertData({questionId: 2, item: item});
              }}
              selected={item.selected}
              colour="earth"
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
                onMultiSelectionRadioBtnClick(
                  item,
                  setQuestionThreePoints,
                  questionThreePoints,
                  7,
                  questionThreeOptionsList,
                  setQuestionThreeOptionsList,
                  3,
                );
              }}
              selected={item.selected}
              colour="earth"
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
                setupAndInsertData({questionId: 4, item: item});
              }}
              selected={item.selected}
              colour="earth"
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

  const onViewableItemsChanged = useRef(({viewableItems, changed}) => {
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
      flatListRef.current.scrollToIndex({animated: true, index: position});
    }
  };

  const getStepIndicatorIconConfig = ({position, stepStatus}) => {
    return {
      name: 'check',
      color: stepStatus === 'finished' ? theme.WHITE : theme.BLUE_EARTH,
      size: 10,
    };
  };

  const renderStepIndicator = (params: any) => (
    <Icon {...getStepIndicatorIconConfig(params)} />
  );

  return (
    <SafeAreaView style={{flex: 1}} testID="@ImpactProfilingScreen">
      <View style={styles.container} testID="@ImpactProfile">
        <MyAppBar
          imageLeftStyle={{width: wp('12%')}}
          titleName={t('Profile.ESG.header')}
          titleNameStyle={styles.headerTextStyle}
          leftImage={require('../../resources/img/ic-back.png')}
          onLeftImagePress={() => navigation.goBack()}
          rightFirstImage={require('../../resources/img/ic-chat.png')}
        />
        <View testID="@FlatList">
          {useMemo(
            () => (
              <FlatList
                ref={flatListRef}
                style={styles.flatListStyle}
                persistentScrollbar={false}
                onViewableItemsChanged={onViewableItemsChanged.current}
                viewabilityConfig={viewabilityConfig}
                horizontal={true}
                scrollEventThrottle={0}
                pagingEnabled={true}
                scrollEnabled={true}
                data={listArray}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
              />
            ),
            [listArray, renderItem, styles.flatListStyle, viewabilityConfig],
          )}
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
      marginLeft: wp('2%'),
    },
    nextButtonViewStyleDisabled: {
      flex: 1,
      borderRadius: 8,
      alignItems: 'center',
      backgroundColor: theme.LIGHT_BUTTON_COLOR,
      padding: wp('3.5%'),
      marginVertical: hp('1.8%'),
      marginLeft: wp('2%'),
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
      flexGrow: 1,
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
