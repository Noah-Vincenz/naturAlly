import React, {useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  FlatList,
  Platform,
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
import {RadioButtonWithTextNew} from '../../model/RadioButtons';
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_SMALL_12,
  FONT_SIZE_SMALL_15,
} from '../../resources/styles/typography';
import {
  questionFiveOptions,
  questionFourOptions,
  questionOneOptions,
  questionThreeOptions,
  questionTwoOptions,
} from './util/CompleteProfileQuestionsData';
import {STEPPER_GRAY, WHITE} from 'resources/styles/colours';
import {MyAppBar} from '../../components/MyAppBar';
import {FONT_FAMILY_NETTO_PRO} from '../../resources/styles/fontfamily';
import {
  deleteCompleteProfileAnswer,
  getAllCompleteProfileAnswer,
  insertCompleteProfileAnswer,
  insertCompleteProfileAnswerFromDb,
} from '../../database/DatabaseConfig';
import {updateUserDetailsAction} from '../../state/user/action-creator';

//create your forceUpdate hook
function useForceUpdate() {
  const [value, setValue] = useState(0);
  return () => setValue(value => value + 1);
}

// create a component
export function CompleteProfileQueAnsScreen({route, navigation}) {
  const [questionOnePoints, setQuestionOnePoints] = useState(null);
  const [questionOneOptionsList, setQuestionOneOptionsList] =
    useState(questionOneOptions);
  const [questionTwoPoints, setQuestionTwoPoints] = useState(null);
  const [questionTwoOptionsList, setQuestionTwoOptionsList] =
    useState(questionTwoOptions);
  const [questionThreePoints, setQuestionThreePoints] = useState(null);
  const [questionThreeOptionsList, setQuestionThreeOptionsList] =
    useState(questionThreeOptions);
  const [questionFourPoints, setQuestionFourPoints] = useState(null);
  const [questionFourOptionsList, setQuestionFourOptionsList] =
    useState(questionFourOptions);
  const [questionFivePoints, setQuestionFivePoints] = useState(null);
  const [questionFiveOptionsList, setQuestionFiveOptionsList] =
    useState(questionFiveOptions);
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const dispatch = useDispatch();
  const {userProfileSection} = route.params;
  const [allAnswers, setAllAnswers] = useState(
    userProfileSection.completeProfileAssessment
      ? userProfileSection.completeProfileAssessment
      : [],
  );

  const [stepperCurrentIndex, setStepperCurrentIndex] = useState(0);
  const customStyles = {
    stepIndicatorSize: 20,
    currentStepIndicatorSize: 20,
    separatorStrokeWidth: 2,
    currentStepStrokeWidth: 2,
    stepStrokeCurrentColor: theme.PRIMARY_BUTTON_COLOR,
    stepStrokeWidth: 2,
    separatorStrokeFinishedWidth: 4,
    stepStrokeFinishedColor: theme.PRIMARY_BUTTON_COLOR,
    stepStrokeUnFinishedColor: STEPPER_GRAY,
    separatorFinishedColor: theme.PRIMARY_BUTTON_COLOR,
    separatorUnFinishedColor: STEPPER_GRAY,
    stepIndicatorFinishedColor: theme.PRIMARY_BUTTON_COLOR,
    stepIndicatorUnFinishedColor: WHITE,
    stepIndicatorCurrentColor: WHITE,
    stepIndicatorLabelFontSize: 13,
    currentStepIndicatorLabelFontSize: 15,
    stepIndicatorLabelCurrentColor: 'aqua',
    stepIndicatorLabelFinishedColor: WHITE,
    stepIndicatorLabelUnFinishedColor: STEPPER_GRAY,
    labelColor: theme.PRIMARY_BACKGROUND_COLOR,
    labelSize: 12,
    currentStepLabelColor: theme.PRIMARY_BUTTON_COLOR,
  };
  const flatListRef = useRef();
  const listArray = [1, 2, 3, 4, 5];
  const question4Array = [1, 2, 3, 4, 5];
  const question5Array = [1, 2, 3, 4, 5];
  const forceUpdate = useForceUpdate();

  const setupInsertData = ({questionId, item}) => {
    const profileAnswerObject = {
      id: item.id,
      questionNumber: questionId,
      optionId: item.id,
      optionName: item.name,
      points: item.points,
    };
    if (!item.selected) {
      deleteCompleteProfileAnswer(questionId, item.id);
    } else {
      insertCompleteProfileAnswer(profileAnswerObject);
    }
  };

  const callFetchSavedAnswers = async () => {
    let data = getAllCompleteProfileAnswer();
    if (data && data.length > 0) {
      setAllAnswers(data);
    } else {
      // if no data in realm storage we will use DB data
      if (userProfileSection.completeProfileAssessment) {
        // if DB data is present then 1) copy all the data into realm 1 by 1 and 2) set the data state to be this data
        userProfileSection.completeProfileAssessment.forEach(elem => {
          insertCompleteProfileAnswerFromDb(elem);
        });
        setAllAnswers(userProfileSection.completeProfileAssessment);
      } else {
        setAllAnswers([]);
      }
    }
    setUpAnswersOfAllQuestions();
  };

  const setUpAnswersOfAllQuestions = () => {
    for (let i = 0; i < allAnswers.length; i++) {
      const element = allAnswers[i];
      checkAndUpdateDataOfRadioList(element);
    }
  };

  const checkAndUpdateDataOfRadioList = element => {
    if (element.questionNumber === 1) {
      let updateStateOne = updateOptionsState(questionOneOptionsList, element);
      setQuestionOneOptionsList(updateStateOne);
      setQuestionOnePoints(element.points);
    } else if (element.questionNumber === 2) {
      let updateStateTwo = updateOptionsState(questionTwoOptionsList, element);
      setQuestionTwoOptionsList(updateStateTwo);
      setQuestionTwoPoints(element.points);
    } else if (element.questionNumber === 3) {
      let updateStateThree = updateOptionsState(
        questionThreeOptionsList,
        element,
      );
      setQuestionThreeOptionsList(updateStateThree);
      setQuestionThreePoints(element.points);
    } else if (element.questionNumber > 40 && element.questionNumber < 50) {
      let index = lastDigit(element.questionNumber);
      let updateStateFour = updateMultipleOptionsState(
        questionFourOptionsList,
        element,
        index - 1,
      );
      setQuestionFourOptionsList(updateStateFour);
    } else if (element.questionNumber > 50) {
      let index = lastDigit(element.questionNumber);
      let updateStateFive = updateMultipleOptionsState(
        questionFiveOptionsList,
        element,
        index - 1,
      );
      setQuestionFiveOptionsList(updateStateFive);
    }
  };

  function lastDigit(n) {
    // return the last digit
    return n % 10;
  }

  const updateMultipleOptionsState = (list, item, index) => {
    list[index] = list[index].map(it =>
      it.id === item.id ? {...it, selected: true} : {...it, selected: false},
    );
    return list;
  };

  const updateOptionsState = (optionList, element) => {
    return optionList.map(it =>
      it.id === element.optionId
        ? {...it, selected: true}
        : {...it, selected: false},
    );
  };

  // for radio buttons in screen 1, 2 and 3
  const onRadioBtnClick = (item, list, setList, setPoints) => {
    if (item.selected) {
      // if item is already selected
      let updatedState = list.map(it => {
        it.selected = false;
        return it;
      });
      setList(updatedState);
      setPoints(null);
    } else {
      let updatedState = list.map(it => {
        it.selected = it.id === item.id;
        return it;
      });
      setList(updatedState);
      setPoints(item.points);
    }
  };

  const generateKey = pre => {
    return `${pre}_${new Date().getTime()}`;
  };

  // for radio buttons in stepper screen 4 and 5
  const onMultipleListRadioBtnClick = (
    item,
    list,
    setList,
    setPoints,
    index,
  ) => {
    if (item.selected) {
      // if item is already selected
      let updatedState = [
        ...list.slice(0, index),
        list[index].map(it => {
          it.selected = false;
          return it;
        }),
        ...list.slice(index + 1, list.length),
      ];
      setList(updatedState);
      setPoints(null);
    } else {
      let updatedState = [
        ...list.slice(0, index),
        list[index].map(it => {
          it.selected = it.id === item.id;
          return it;
        }),
        ...list.slice(index + 1, list.length),
      ];
      setList(updatedState);
      setPoints(item.points);
    }
  };

  // updating state is done asynchronously
  // this function gets triggered whenever one of the dependencies in the square brackets gets changed
  useEffect(() => {
    callFetchSavedAnswers().then(r => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    questionOnePoints,
    questionTwoPoints,
    questionThreePoints,
    questionFourPoints,
    questionFivePoints,
  ]);

  // for step screens with multiple questions
  const setFlatListOfQuestions = item => {
    if (item === 4) {
      return question4Array.map(subItem => (
        <View key={generateKey(`mmView${item}${subItem}`)}>
          <Text style={styles.questionTextStyle}>
            {t(`Profile.CompleteProfile.Question${item}${subItem}.q`)}
          </Text>

          {questionFourOptionsList[subItem - 1] === undefined ? (
            <View />
          ) : (
            <View style={styles.modalContainer} key={generateKey('mView')}>
              {questionFourOptionsList[subItem - 1].map((optionItem, index) => (
                <View key={generateKey(`view${item}${subItem}${index}`)}>
                  {index !== 0 ? <View style={styles.lineStyle} /> : <View />}

                  <RadioButtonWithTextNew
                    onPress={() => {
                      onMultipleListRadioBtnClick(
                        optionItem,
                        questionFourOptionsList,
                        setQuestionFourOptionsList,
                        setQuestionFourPoints,
                        subItem - 1,
                      );
                      let qID = `${item}${subItem}`;
                      let intQId = parseInt(qID, 10);
                      forceUpdate();
                      setupInsertData({questionId: intQId, item: optionItem});
                    }}
                    selected={optionItem.selected}
                    colour="sun"
                    key={generateKey(`radioButton${index}${subItem}`)}>
                    {t(
                      `Profile.CompleteProfile.Question${item}${subItem}.${optionItem.name}`,
                    )}
                  </RadioButtonWithTextNew>
                </View>
              ))}
            </View>
          )}
        </View>
      ));
    } else if (item === 5) {
      return question5Array.map(subItem => (
        <View key={`${item}${subItem}`}>
          <Text style={styles.questionTextStyle}>
            {t(`Profile.CompleteProfile.Question${item}${subItem}.q`)}
          </Text>

          {questionFiveOptionsList[subItem - 1] === undefined ? (
            <View />
          ) : (
            <View style={styles.modalContainer} key={`${item}${subItem}`}>
              {questionFiveOptionsList[subItem - 1].map((optionItem, index) => (
                <View key={`${subItem}${index}`}>
                  {index !== 0 ? <View style={styles.lineStyle} /> : <View />}

                  <RadioButtonWithTextNew
                    onPress={() => {
                      onMultipleListRadioBtnClick(
                        optionItem,
                        questionFiveOptionsList,
                        setQuestionFiveOptionsList,
                        setQuestionFivePoints,
                        subItem - 1,
                      );
                      let qID = `${item}${subItem}`;
                      let intQId = parseInt(qID, 10);
                      forceUpdate();
                      setupInsertData({questionId: intQId, item: optionItem});
                    }}
                    selected={optionItem.selected}
                    colour="sun"
                    key={`${item}${subItem}${index}`}>
                    {t(
                      `Profile.CompleteProfile.Question${item}${subItem}.${optionItem.name}`,
                    )}
                  </RadioButtonWithTextNew>
                </View>
              ))}
            </View>
          )}
        </View>
      ));
    } else {
      return <View />;
    }
  };

  const renderItem = ({item}) => {
    return (
      <ScrollView key={`${item}`}>
        <View
          style={styles.questionsContainer}
          key={generateKey(`rView${item}`)}>
          {item === 4 || item === 5 ? (
            setFlatListOfQuestions(item)
          ) : (
            <>
              {renderTitle(item)}
              <View style={styles.modalContainer}>
                {renderOptionsList(item)}
              </View>
            </>
          )}
        </View>
      </ScrollView>
    );
  };

  // for step screens with single questions
  const renderOptionsList = optionItem => {
    switch (optionItem) {
      case 1:
        return questionOneOptionsList.map((item, index) => (
          <View key={`${index}`}>
            {index !== 0 ? <View style={styles.lineStyle} /> : <View />}
            <RadioButtonWithTextNew
              onPress={() => {
                onRadioBtnClick(
                  item,
                  questionOneOptionsList,
                  setQuestionOneOptionsList,
                  setQuestionOnePoints,
                );
                setupInsertData({questionId: 1, item: item});
              }}
              selected={item.selected}
              colour="sun"
              key={item.id}>
              {t(`Profile.CompleteProfile.Question1.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));
      case 2:
        return questionTwoOptionsList.map((item, index) => (
          <View key={`${index}`}>
            {index !== 0 ? <View style={styles.lineStyle} /> : <View />}

            <RadioButtonWithTextNew
              onPress={() => {
                onRadioBtnClick(
                  item,
                  questionTwoOptionsList,
                  setQuestionTwoOptionsList,
                  setQuestionTwoPoints,
                );
                setupInsertData({questionId: 2, item: item});
              }}
              selected={item.selected}
              colour="sun"
              key={item.id}>
              {t(`Profile.CompleteProfile.Question2.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));
      case 3:
        return questionThreeOptionsList.map((item, index) => (
          <View key={`${index}`}>
            {index !== 0 ? <View style={styles.lineStyle} /> : <View />}

            <RadioButtonWithTextNew
              onPress={() => {
                onRadioBtnClick(
                  item,
                  questionThreeOptionsList,
                  setQuestionThreeOptionsList,
                  setQuestionThreePoints,
                );
                setupInsertData({questionId: 3, item: item});
              }}
              selected={item.selected}
              colour="sun"
              key={item.id}>
              {t(`Profile.CompleteProfile.Question3.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));
      case 4:
        return <View />;
      case 5:
        return <View />;

      default:
        return <View />;
    }
  };

  const renderTitle = item => {
    if (item === 4 || item === 5) {
      return <View />;
    } else {
      return (
        <Text style={styles.questionTextStyle}>
          {t(`Profile.CompleteProfile.Question${item}.q`)}
        </Text>
      );
    }
  };

  const setUpSubTitle = index => {
    switch (index) {
      case 0:
        return (
          <Text style={styles.subHeaderTextStyle}>
            {t('Profile.CompleteProfile.education_qualification')}
          </Text>
        );
      case 1:
        return (
          <Text style={styles.subHeaderTextStyle}>
            {t('Profile.CompleteProfile.professional_experience')}
          </Text>
        );
      case 2:
        return (
          <Text style={styles.subHeaderTextStyle}>
            {t('Profile.CompleteProfile.experience_with_investment_services')}
          </Text>
        );
      case 3:
        return (
          <Text style={styles.subHeaderTextStyle}>
            {t(
              'Profile.CompleteProfile.experience_with_securities_investments',
            )}
          </Text>
        );
      case 4:
        return (
          <Text style={styles.subHeaderTextStyle}>
            {t('Profile.CompleteProfile.knowledge_with_securities_investments')}
          </Text>
        );

      default:
        return <View />;
    }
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
      color: stepStatus === 'finished' ? theme.WHITE : theme.ORANGE_SUN,
      size: 10,
    };
  };

  const renderStepIndicator = (params: any) => (
    <Icon {...getStepIndicatorIconConfig(params)} />
  );

  const checkForAllAnswersGiven = currentIndex => {
    let isSelected = false;
    if (currentIndex === 0) {
      for (let i = 0; i < questionOneOptionsList.length; i++) {
        if (questionOneOptionsList[i].selected) {
          isSelected = true;
          break;
        }
      }
      return isSelected;
    } else if (currentIndex === 1) {
      for (let i = 0; i < questionTwoOptionsList.length; i++) {
        if (questionTwoOptionsList[i].selected) {
          isSelected = true;
          break;
        }
      }
      return isSelected;
    } else if (currentIndex === 2) {
      for (let i = 0; i < questionThreeOptionsList.length; i++) {
        if (questionThreeOptionsList[i].selected) {
          isSelected = true;
          break;
        }
      }
      return isSelected;
    } else if (currentIndex === 3) {
      let count = 0;
      for (let i = 0; i < questionFourOptionsList.length; i++) {
        const elements = questionFourOptionsList[i];
        for (let j = 0; j < elements.length; j++) {
          if (elements[j].selected) {
            count = count + 1;
            break;
          }
        }
      }
      return count === questionFourOptionsList.length;
    } else if (currentIndex === 4) {
      let count = 0;
      for (let i = 0; i < questionFiveOptionsList.length; i++) {
        const elements = questionFiveOptionsList[i];
        for (let j = 0; j < elements.length; j++) {
          if (elements[j].selected) {
            count = count + 1;
            break;
          }
        }
      }
      return count === questionFiveOptionsList.length;
    }
  };

  return (
    <SafeAreaView style={{flex: 1}} testID="@CompleteProfile">
      <View style={styles.container} testID="@CompleteProfileHeader">
        <MyAppBar
          imageLeftStyle={{width: wp('12%')}}
          titleName={'naturAlly'}
          leftImage={require('../../resources/img/ic-back.png')}
          onLeftImagePress={() => navigation.goBack()}
          rightFirstImage={require('../../resources/img/ic-chat.png')}
        />
        <View>
          <View style={styles.subContainer}>
            <Text style={styles.whiteTextStyle}>
              {t('Profile.CompleteProfile.complete_your_profile')}
            </Text>
            {setUpSubTitle(stepperCurrentIndex)}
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

          <FlatList
            testID="@FlatListId"
            ref={flatListRef}
            style={styles.flatListStyle}
            persistentScrollbar={true}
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
        <View style={styles.buttonContainer}>
          {stepperCurrentIndex === 0 ? (
            <View
              style={[
                styles.nextButtonViewStyle,
                {backgroundColor: 'translucent'},
              ]}
            />
          ) : (
            <TouchableOpacity
              testID="@Button"
              onPress={() => {
                scrollFlatListToPosition(stepperCurrentIndex - 1);
              }}
              style={styles.backButtonViewStyle}>
              <Text style={styles.nextButtonTextStyle}>
                {t('Profile.CompleteProfile.backBTN')}
              </Text>
            </TouchableOpacity>
          )}
          {stepperCurrentIndex === listArray.length - 1 &&
          checkForAllAnswersGiven(stepperCurrentIndex) ? (
            <TouchableOpacity
              onPress={() => {
                const answersToBeSavedFromRealm = getAllCompleteProfileAnswer();
                userProfileSection.completeProfileAssessment =
                  answersToBeSavedFromRealm;
                dispatch(
                  updateUserDetailsAction(
                    {
                      completeProfileAssessment: answersToBeSavedFromRealm,
                    },
                    apiResponseStatus => {
                      if (apiResponseStatus && apiResponseStatus === 204) {
                        console.debug('Successfully updated user data from CompleteProfileQueAnsScreen');
                      } else {
                        console.debug('Failed to update user data from CompleteProfileQueAnsScreen');
                      }
                      navigation.goBack();
                    },
                  ),
                );
              }}
              style={[styles.nextButtonViewStyle, {marginLeft: wp('2%')}]}>
              <Text style={styles.nextButtonTextStyle}>
                {t('Profile.CompleteProfile.saveBTN')}
              </Text>
            </TouchableOpacity>
          ) : checkForAllAnswersGiven(stepperCurrentIndex) ? (
            <TouchableOpacity
              onPress={() => {
                scrollFlatListToPosition(stepperCurrentIndex + 1);
              }}
              style={[styles.nextButtonViewStyle, {marginLeft: wp('2%')}]}>
              <Text style={styles.nextButtonTextStyle}>
                {t('Profile.CompleteProfile.nextBTN')}
              </Text>
            </TouchableOpacity>
          ) : (
            <View
              style={[
                styles.nextButtonViewStyle,
                {marginLeft: wp('2%'), backgroundColor: 'translucent'},
              ]}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
    },

    noteText: {
      fontSize: FONT_SIZE_SMALL_12,
      marginBottom: hp('1%'),
      color: theme.SECONDARY_TEXT_COLOR,
    },
    tableBorder: {
      borderWidth: wp('0.3%'),
      borderColor: theme.PRIMARY_BORDER_COLOR,
    },
    tableHead: {},
    tableHeadText: {
      fontSize: FONT_SIZE_SMALL_15,
      alignSelf: 'center',
      margin: wp('2%'),
      color: theme.PRIMARY_TEXT_COLOR,
    },
    tableRowText: {
      fontSize: FONT_SIZE_SMALL,
      alignSelf: 'center',
      color: theme.PRIMARY_TEXT_COLOR,
    },
    radioButton: {
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
    },

    subContainer: {
      padding: wp('3.5%'),
    },
    whiteTextStyle: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL,
      marginVertical: hp('0.5%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    subHeaderTextStyle: {
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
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
    nextButtonViewStyle: {
      flex: 1,
      borderRadius: 8,
      alignItems: 'center',
      backgroundColor: theme.PRIMARY_BUTTON_COLOR,
      padding: wp('3.5%'),
      marginVertical: hp('1.8%'),
    },
    nextButtonTextStyle: {
      color: theme.WHITE_DARK,
      fontSize: FONT_SIZE_SMALL_15,
      textTransform: 'uppercase',
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    questionTextStyle: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL_15,
      marginVertical: hp('0.8%'),
      padding: wp('1.5%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    buttonContainer: {
      position: 'absolute',
      bottom: 0,
      flexDirection: 'row',
      width: wp('95%'),
      alignSelf: 'center',
    },
    flatListStyle: {
      marginHorizontal: wp('2%'),
      height: hp('65%'),
      paddingBottom: Platform.OS === 'ios' ? hp('5%') : hp('0.5%'),
    },
    stepperContainer: {
      marginVertical: hp('1.8%'),
      width: wp('95%'),
    },
    questionsContainer: {
      width: wp('96%'),
    },
    lineStyle: {
      alignSelf: 'center',
      height: 2,
      width: '96%',
      backgroundColor: theme.RADIO_BUTTON_LINE_COLOR,
    },
  });
