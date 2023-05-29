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
import {
  getAllCompleteRiskProfileAnswer,
  insertCompleteRiskProfileAnswer,
} from '../../database/DatabaseConfig';
import {
  RadioButtonWithTextNew,
  TableRadioButtonNew,
} from '../../model/RadioButtons';
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_SMALL_12,
  FONT_SIZE_SMALL_15,
} from '../../resources/styles/typography';
import {
  questionOneOptions,
  questionThreeOptions,
  questionTwoOptions,
} from '../profile/util/CompleteRiskProfilingQuestionsData';
import {STEPPER_GRAY, WHITE} from 'resources/styles/colours';
import {MyAppBar} from '../../components/MyAppBar';
import {Cols, Row, Table, TableWrapper} from 'react-native-table-component';
import {Slider} from '@miblanchard/react-native-slider';
import {FONT_FAMILY_NETTO_PRO} from '../../resources/styles/fontfamily';
import {updateUserDetailsAction} from '../../state/user/action-creator';

//create your forceUpdate hook
function useForceUpdate() {
  const [value, setValue] = useState(0);
  return () => setValue(value => value + 1);
}

// create a component
export function CompleteRiskProfilingScreen({route, navigation}) {
  const [questionOnePoints, setQuestionOnePoints] = useState(null);
  const [questionOneOptionsList, setQuestionOneOptionsList] =
    useState(questionOneOptions);
  const [questionTwoPoints, setQuestionTwoPoints] = useState(null);
  const [questionTwoOptionsList, setQuestionTwoOptionsList] =
    useState(questionTwoOptions);
  const [questionThreePoints, setQuestionThreePoints] = useState(null);
  const [questionThreeOptionsList, setQuestionThreeOptionsList] =
    useState(questionThreeOptions);

  const [datapo, setDatapo] = useState();

  console.log('postion', datapo);

  const [doneDisabled, setDoneDisabled] = useState(true);
  const dispatch = useDispatch();
  const [timeHorizonScore, setTimeHorizonScore] = useState(null);
  const [riskToleranceScore, setRiskToleranceScore] = useState(null);
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const tableHead = ['', 'Highest profit', 'Highest loss'];
  const {userVenusSection} = route.params;
  const [allAnswers, setAllAnswers] = useState(
    userVenusSection.completeRiskProfileAssessment
      ? userVenusSection.completeRiskProfileAssessment
      : [],
  );

  const elementRadioButton = (index, element) => (
    <TableRadioButtonNew
      onPress={() => {
        onRadioBtnClick(
          element,
          questionThreeOptionsList,
          setQuestionThreeOptionsList,
          setQuestionThreePoints,
          9,
        );
        setupAndInsertData({
          questionId: 9,
          item: element,
        });
      }}
      selected={element.selected}
      key={element.id}
      colour="venus"
    />
  );
  const tableData = [
    [
      elementRadioButton(0, questionThreeOptionsList[8][0]),
      elementRadioButton(1, questionThreeOptionsList[8][1]),
      elementRadioButton(2, questionThreeOptionsList[8][2]),
      elementRadioButton(3, questionThreeOptionsList[8][3]),
      elementRadioButton(4, questionThreeOptionsList[8][4]),
    ],
    ['7500€', '14.800€', '20.500€', '26.800€', '31.500€'],
    ['-2.100€', '-3.900€', '-7.700€', '-12.100€', '-15.400€'],
  ];

  const [stepperCurrentIndex, setStepperCurrentIndex] = useState(0);
  const customStyles = {
    stepIndicatorSize: 20,
    currentStepIndicatorSize: 20,
    separatorStrokeWidth: 2,
    currentStepStrokeWidth: 4,
    stepStrokeCurrentColor: theme.YELLOW_VENUS,
    stepStrokeWidth: 2,
    separatorStrokeFinishedWidth: 4,
    stepStrokeFinishedColor: theme.YELLOW_VENUS,
    stepStrokeUnFinishedColor: STEPPER_GRAY,
    separatorFinishedColor: theme.YELLOW_VENUS,
    separatorUnFinishedColor: STEPPER_GRAY,
    stepIndicatorFinishedColor: theme.YELLOW_VENUS,
    stepIndicatorUnFinishedColor: WHITE,
    stepIndicatorCurrentColor: WHITE,
    stepIndicatorLabelFontSize: 13,
    currentStepIndicatorLabelFontSize: 15,
    stepIndicatorLabelCurrentColor: 'aqua',
    stepIndicatorLabelFinishedColor: WHITE,
    stepIndicatorLabelUnFinishedColor: STEPPER_GRAY,
    labelColor: theme.PRIMARY_BACKGROUND_COLOR,
    labelSize: 12,
    currentStepLabelColor: theme.YELLOW_VENUS,
  };
  const flatListRef = useRef();
  const listArray = [1, 2, 3];
  const question1Array = [1, 2, 3, 4, 5, 6, 7, 8];
  const question2Array = [1, 2, 3, 4];
  const question3Array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const forceUpdate = useForceUpdate();

  const setupAndInsertData = ({questionId, item}) => {
    const riskAnswerObject = {
      id: questionId,
      questionNumber: questionId,
      optionId: item.id,
      optionName: item.name,
      points: item.points,
      type: item.type,
      value: item.value,
    };
    try {
      insertCompleteRiskProfileAnswer(riskAnswerObject);
    } catch (error) {
      console.error(
        'Error occurred when trying to insert Complete Risk profile answer',
      );
      throw error;
    }
  };

  const setupSliderInsertData = ({questionId, item, sliderValue}) => {
    const riskAnswerObject = {
      id: questionId,
      questionNumber: questionId,
      optionId: item.id,
      optionName: item.name,
      points: item.points,
      type: item.type,
      value: sliderValue,
    };
    let element = questionOneOptionsList[questionId - 1];
    element.value = sliderValue;
    element.selected = true;
    let tempQuestionOneOptionList = questionOneOptionsList;
    tempQuestionOneOptionList[questionId - 1] = element;
    setQuestionOneOptionsList(tempQuestionOneOptionList);
    try {
      insertCompleteRiskProfileAnswer(riskAnswerObject);
    } catch (error) {
      console.error(
        'Error occurred when trying to insert Complete Risk profile answer',
      );
      throw error;
    }
  };

  function lastDigit(n) {
    // return the last digit
    return n % 10;
  }

  function lastTwoDigit(n) {
    // return the last digit
    return n % 100;
  }
  const updateMultipleOptionsState = (list, item, index) => {
    if (
      item.questionNumber === 4 ||
      item.questionNumber === 5 ||
      item.questionNumber === 6 ||
      item.questionNumber === 7 ||
      item.questionNumber === 8
    ) {
      return list;
    } else {
      list[index] = list[index].map(it =>
        it.id === item.optionId
          ? {...it, selected: true}
          : {...it, selected: false},
      );
      return list;
    }
  };

  const callFetchSavedAnswers = async () => {
    let data = getAllCompleteRiskProfileAnswer();
    if (data) {
      setAllAnswers(data);
    } else {
      // if no data in realm storage we will use DB data
      setAllAnswers(
        userVenusSection.completeRiskProfileAssessment
          ? userVenusSection.completeRiskProfileAssessment
          : [],
      );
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
    if (
      element.questionNumber === 11 ||
      element.questionNumber === 12 ||
      element.questionNumber === 13 ||
      element.questionNumber === 4 ||
      element.questionNumber === 5 ||
      element.questionNumber === 6 ||
      element.questionNumber === 7 ||
      element.questionNumber === 8
    ) {
      let index = lastDigit(element.questionNumber);
      let updateStateOne = updateMultipleOptionsState(
        questionOneOptionsList,
        element,
        index - 1,
      );
      setQuestionOneOptionsList(updateStateOne);
    } else if (
      element.questionNumber === 21 ||
      element.questionNumber === 22 ||
      element.questionNumber === 23 ||
      element.questionNumber === 24
    ) {
      let index = lastDigit(element.questionNumber);
      let updateStateTwo = updateMultipleOptionsState(
        questionTwoOptionsList,
        element,
        index - 1,
      );
      setQuestionTwoOptionsList(updateStateTwo);
    } else if (element.questionNumber > 30) {
      let index = lastDigit(element.questionNumber);
      if (element.questionNumber > 100) {
        index = lastTwoDigit(element.questionNumber);
      }
      let updateStateThree = updateMultipleOptionsState(
        questionThreeOptionsList,
        element,
        index - 1,
      );
      setQuestionThreeOptionsList(updateStateThree);
    }
    forceUpdate();
  };

  const onRadioBtnClick = (item, list, setList, setPoints, questionId) => {
    let updatedState = [
      ...list.slice(0, 8),
      list[8].map(it =>
        it.id === item.id ? {...it, selected: true} : {...it, selected: false},
      ),
      ...list.slice(9, list.length),
    ];
    setList(updatedState);
    setPoints(item.points);
  };

  // updating state is done asynchronously
  // this function gets triggered whenever one of the dependencies in the square brackets gets changed
  useEffect(() => {
    callFetchSavedAnswers().then(r => {
      setDoneDisabled(
        questionOnePoints == null ||
          questionTwoPoints == null ||
          questionThreePoints == null,
      );

      if (questionOnePoints != null && questionTwoPoints != null) {
        setTimeHorizonScore(questionOnePoints + questionTwoPoints);
      }
      if (questionThreePoints != null) {
        setRiskToleranceScore(questionThreePoints);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionOnePoints, questionThreePoints, questionTwoPoints]);

  const generateKey = pre => {
    return `${pre}_${new Date().getTime()}`;
  };
  const onMultipleListRadioBtnClick = (
    item,
    list,
    setList,
    setPoints,
    index,
  ) => {
    list[index] = list[index].map(it =>
      it.id === item.id ? {...it, selected: true} : {...it, selected: false},
    );
    setList(list);
    setPoints(item.id);
  };

  const setFlatListOfQuestions = item => {
    if (item === 1) {
      return question1Array.map(subItem => (
        <View key={generateKey(`mmView${item}${subItem}`)}>
          <View style={{flexDirection: 'row'}}>
            <Text style={styles.questionTextStyle}>{`${subItem}.`}</Text>
            <Text style={[styles.questionTextStyle, {flex: 1}]}>
              {t(`Profile.CompleteRisk.Question${item}${subItem}.q`)}
            </Text>
          </View>

          {subItem === 4 ? (
            <View
              style={[styles.modalContainer, {paddingHorizontal: wp('5%')}]}>
              <Text style={styles.questionTextStyler}>
                {questionOneOptionsList[3].value} Person
              </Text>
              <Slider
                value={questionOneOptionsList[3].value}
                onSlidingComplete={sliderPosition => {
                  setDatapo(sliderPosition);
                  setupSliderInsertData({
                    questionId: 4,
                    item: questionOneOptionsList[3],
                    sliderValue: sliderPosition[0],
                  });
                }}
                minimumValue={1}
                maximumValue={5}
                step={1}
                minimumTrackTintColor={theme.YELLOW_VENUS}
                maximumTrackTintColor={theme.SECONDARY_BACKGROUND_COLOR}
                thumbTintColor={theme.YELLOW_VENUS}
                style={styles.sliderStyle}
                thumbStyle={styles.sliderThumbStyle}
                trackStyle={styles.trackStyle}
              />
              <View style={styles.sliderViewStyle}>
                <Text style={styles.questionTextStyle}>
                  {t(`Profile.CompleteRisk.Question${item}${subItem}.a1`)}
                </Text>
                <Text style={styles.questionTextStyle}>
                  {t(`Profile.CompleteRisk.Question${item}${subItem}.a2`)}
                </Text>
                <Text style={styles.questionTextStyle}>
                  {t(`Profile.CompleteRisk.Question${item}${subItem}.a3`)}
                </Text>
              </View>
            </View>
          ) : subItem === 5 ? (
            <View
              style={[styles.modalContainer, {paddingHorizontal: wp('5%')}]}>
              <Text style={styles.questionTextStyler}>
                {questionOneOptionsList[4].value} Income
              </Text>
              <Slider
                value={questionOneOptionsList[4].value}
                onSlidingComplete={sliderPosition => {
                  setDatapo(sliderPosition);
                  setupSliderInsertData({
                    questionId: 5,
                    item: questionOneOptionsList[4],
                    sliderValue: sliderPosition[0],
                  });
                }}
                minimumValue={1}
                maximumValue={5}
                step={1}
                minimumTrackTintColor={theme.YELLOW_VENUS}
                maximumTrackTintColor={theme.SECONDARY_BACKGROUND_COLOR}
                thumbTintColor={theme.YELLOW_VENUS}
                style={styles.sliderStyle}
                thumbStyle={styles.sliderThumbStyle}
                trackStyle={styles.trackStyle}
              />
              <View style={styles.sliderViewStyle}>
                <Text style={styles.questionTextStyle}>
                  {t(`Profile.CompleteRisk.Question${item}${subItem}.a1`)}
                </Text>
                <Text style={styles.questionTextStyle}>
                  {t(`Profile.CompleteRisk.Question${item}${subItem}.a2`)}
                </Text>
                <Text style={styles.questionTextStyle}>
                  {t(`Profile.CompleteRisk.Question${item}${subItem}.a3`)}
                </Text>
              </View>
            </View>
          ) : subItem === 6 ? (
            <View
              style={[styles.modalContainer, {paddingHorizontal: wp('5%')}]}>
              <Text style={styles.questionTextStyler}>
                {questionOneOptionsList[5].value}€
              </Text>
              <Slider
                value={questionOneOptionsList[5].value}
                onSlidingComplete={sliderPosition => {
                  setDatapo(sliderPosition);
                  setupSliderInsertData({
                    questionId: 6,
                    item: questionOneOptionsList[5],
                    sliderValue: sliderPosition[0],
                  });
                }}
                minimumValue={500}
                maximumValue={5000}
                step={500}
                minimumTrackTintColor={theme.YELLOW_VENUS}
                maximumTrackTintColor={theme.SECONDARY_BACKGROUND_COLOR}
                thumbTintColor={theme.YELLOW_VENUS}
                style={styles.sliderStyle}
                thumbStyle={styles.sliderThumbStyle}
                trackStyle={styles.trackStyle}
              />
              <View style={styles.sliderViewStyle}>
                <Text style={styles.questionTextStyle}>
                  {t(`Profile.CompleteRisk.Question${item}${subItem}.a1`)}
                </Text>
                <Text style={styles.questionTextStyle}>
                  {t(`Profile.CompleteRisk.Question${item}${subItem}.a2`)}
                </Text>
                <Text style={styles.questionTextStyle}>
                  {t(`Profile.CompleteRisk.Question${item}${subItem}.a3`)}
                </Text>
              </View>
            </View>
          ) : subItem === 7 ? (
            <View
              style={[styles.modalContainer, {paddingHorizontal: wp('5%')}]}>
              <Text style={styles.questionTextStyler}>
                {questionOneOptionsList[6].value}€
              </Text>
              <Slider
                value={questionOneOptionsList[6].value}
                onSlidingComplete={sliderPosition => {
                  setDatapo(sliderPosition);
                  setupSliderInsertData({
                    questionId: 7,
                    item: questionOneOptionsList[6],
                    sliderValue: sliderPosition[0],
                  });
                }}
                minimumValue={500}
                maximumValue={5000}
                step={500}
                minimumTrackTintColor={theme.YELLOW_VENUS}
                maximumTrackTintColor={theme.SECONDARY_BACKGROUND_COLOR}
                thumbTintColor={theme.YELLOW_VENUS}
                style={styles.sliderStyle}
                thumbStyle={styles.sliderThumbStyle}
                trackStyle={styles.trackStyle}
              />
              <View style={styles.sliderViewStyle}>
                <Text style={styles.questionTextStyle}>
                  {t(`Profile.CompleteRisk.Question${item}${subItem}.a1`)}
                </Text>
                <Text style={styles.questionTextStyle}>
                  {t(`Profile.CompleteRisk.Question${item}${subItem}.a2`)}
                </Text>
                <Text style={styles.questionTextStyle}>
                  {t(`Profile.CompleteRisk.Question${item}${subItem}.a3`)}
                </Text>
              </View>
            </View>
          ) : subItem === 8 ? (
            <View
              style={[styles.modalContainer, {paddingHorizontal: wp('5%')}]}>
              <Text style={styles.questionTextStyler}>
                {questionOneOptionsList[7].value}€
              </Text>
              <Slider
                value={questionOneOptionsList[7].value}
                onSlidingComplete={sliderPosition => {
                  setDatapo(sliderPosition);
                  setupSliderInsertData({
                    questionId: 8,
                    item: questionOneOptionsList[7],
                    sliderValue: sliderPosition[0],
                  });
                }}
                minimumValue={500}
                maximumValue={5000}
                step={500}
                minimumTrackTintColor={theme.YELLOW_VENUS}
                maximumTrackTintColor={theme.SECONDARY_BACKGROUND_COLOR}
                thumbTintColor={theme.YELLOW_VENUS}
                style={styles.sliderStyle}
                thumbStyle={styles.sliderThumbStyle}
                trackStyle={styles.trackStyle}
              />
              <View style={styles.sliderViewStyle}>
                <Text style={styles.questionTextStyle}>
                  {t(`Profile.CompleteRisk.Question${item}${subItem}.a1`)}
                </Text>
                <Text style={styles.questionTextStyle}>
                  {t(`Profile.CompleteRisk.Question${item}${subItem}.a2`)}
                </Text>
                <Text style={styles.questionTextStyle}>
                  {t(`Profile.CompleteRisk.Question${item}${subItem}.a3`)}
                </Text>
              </View>
            </View>
          ) : (
            <View style={styles.modalContainer} key={generateKey('mView')}>
              {questionOneOptionsList[subItem - 1].map((optionItem, index) => (
                <View key={generateKey(`view${item}${subItem}${index}`)}>
                  {index !== 0 ? <View style={styles.lineStyle} /> : <View />}

                  <RadioButtonWithTextNew
                    onPress={() => {
                      onMultipleListRadioBtnClick(
                        optionItem,
                        questionOneOptionsList,
                        setQuestionOneOptionsList,
                        setQuestionOnePoints,
                        subItem - 1,
                      );
                      let qID = `${item}${subItem}`;
                      let intQId = parseInt(qID, 10);
                      forceUpdate();
                      setupAndInsertData({
                        questionId: intQId,
                        item: optionItem,
                      });
                    }}
                    selected={optionItem.selected}
                    colour="venus"
                    key={generateKey(`radioButton${index}${subItem}`)}>
                    {t(
                      `Profile.CompleteRisk.Question${item}${subItem}.${optionItem.name}`,
                    )}
                  </RadioButtonWithTextNew>
                </View>
              ))}
            </View>
          )}
        </View>
      ));
    } else if (item === 2) {
      return question2Array.map(subItem => (
        <View key={`${item}${subItem}`}>
          <View style={{flexDirection: 'row'}}>
            <Text style={styles.questionTextStyle}>{`${subItem}.`}</Text>
            <Text style={[styles.questionTextStyle, {flex: 1}]}>
              {t(`Profile.CompleteRisk.Question${item}${subItem}.q`)}
            </Text>
          </View>

          {questionTwoOptionsList[subItem - 1] === undefined ? (
            <View />
          ) : (
            <View style={styles.modalContainer} key={`${item}${subItem}`}>
              {questionTwoOptionsList[subItem - 1].map((optionItem, index) => (
                <View key={`${subItem}${index}`}>
                  {index !== 0 ? <View style={styles.lineStyle} /> : <View />}

                  <RadioButtonWithTextNew
                    onPress={() => {
                      onMultipleListRadioBtnClick(
                        optionItem,
                        questionTwoOptionsList,
                        setQuestionTwoOptionsList,
                        setQuestionTwoPoints,
                        subItem - 1,
                      );
                      let qID = `${item}${subItem}`;
                      let intQId = parseInt(qID, 10);
                      forceUpdate();
                      setupAndInsertData({
                        questionId: intQId,
                        item: optionItem,
                      });
                    }}
                    selected={optionItem.selected}
                    colour="venus"
                    key={`${item}${subItem}${index}`}>
                    {t(
                      `Profile.CompleteRisk.Question${item}${subItem}.${optionItem.name}`,
                    )}
                  </RadioButtonWithTextNew>
                </View>
              ))}
            </View>
          )}
        </View>
      ));
    } else if (item === 3) {
      return question3Array.map(subItem => (
        <View key={`${item}${subItem}`}>
          <View style={{flexDirection: 'row'}}>
            <Text style={styles.questionTextStyle}>{`${subItem}.`}</Text>
            <Text style={[styles.questionTextStyle, {flex: 1}]}>
              {t(`Profile.CompleteRisk.Question${item}${subItem}.q`)}
            </Text>
          </View>

          {questionThreeOptionsList[subItem - 1] === undefined ? (
            <View />
          ) : subItem === 9 ? (
            <Table
              style={{flexDirection: 'column'}}
              borderStyle={{borderWidth: 1}}>
              <Row
                data={tableHead}
                flexArr={[1, 1.2, 1.2, 1.2]}
                onPress={() => console.log('Clickable')}
                style={styles.tableHead}
                textStyle={styles.tableHeadText}
              />
              <TableWrapper style={{flex: 1}}>
                <Cols
                  data={tableData}
                  heightArr={[40, 40, 40, 40, 40]}
                  flexArr={[1, 1.2, 1.2, 1.2]}
                  textStyle={styles.tableRowText}
                />
              </TableWrapper>
            </Table>
          ) : (
            <View style={styles.modalContainer} key={`${item}${subItem}`}>
              {questionThreeOptionsList[subItem - 1].map(
                (optionItem, index) => (
                  <View key={`${subItem}${index}`}>
                    {index !== 0 ? <View style={styles.lineStyle} /> : <View />}

                    <RadioButtonWithTextNew
                      onPress={() => {
                        onMultipleListRadioBtnClick(
                          optionItem,
                          questionThreeOptionsList,
                          setQuestionThreeOptionsList,
                          setQuestionThreePoints,
                          subItem - 1,
                        );
                        let qID = `${item}${subItem}`;
                        let intQId = parseInt(qID, 10);
                        forceUpdate();
                        setupAndInsertData({
                          questionId: intQId,
                          item: optionItem,
                        });
                      }}
                      selected={optionItem.selected}
                      colour="venus"
                      key={`${item}${subItem}${index}`}>
                      {t(
                        `Profile.CompleteRisk.Question${item}${subItem}.${optionItem.name}`,
                      )}
                    </RadioButtonWithTextNew>
                  </View>
                ),
              )}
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
      <ScrollView key={`${item}`} scrollEventThrottle={16}>
        <View style={styles.subContainer}>
          <Text style={styles.whiteTextStyle}>
            {t('Profile.CompleteRisk.completeYourRiskProfile')}
          </Text>
          <Text style={styles.subHeaderTextStyle}>
            {t(`Profile.CompleteRisk.${type}`)}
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
        <View
          style={styles.questionsContainer}
          key={generateKey(`rView${item}`)}>
          {setFlatListOfQuestions(item)}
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
                onPress={() => {
                  scrollFlatListToPosition(stepperCurrentIndex - 1);
                }}
                style={styles.backButtonViewStyle}>
                <Text style={styles.backButtonTextStyle}>
                  {t('Profile.CompleteRisk.backBTN')}
                </Text>
              </TouchableOpacity>
            )}
            {checkForAllAnswersGiven(stepperCurrentIndex) ? (
              stepperCurrentIndex === listArray.length - 1 ? (
                <TouchableOpacity
                  testID="@Button"
                  onPress={() => {
                    const answersToBeSavedFromRealm =
                      getAllCompleteRiskProfileAnswer();
                    console.log('updating DB with', answersToBeSavedFromRealm);
                    userVenusSection.completeRiskProfileAssessment =
                      answersToBeSavedFromRealm;
                    dispatch(
                      updateUserDetailsAction(
                        {
                          venusSection: userVenusSection,
                        },
                        apiResponseStatus => {
                          if (apiResponseStatus && apiResponseStatus === 204) {
                            console.debug('Successfully updated user data');
                          } else {
                            console.debug('Failed to update user data');
                          }
                          navigation.navigate('RiskScreen', {
                            isSuccessModalVisible: false, // we are not re-calculating the risk profile score
                          });
                        },
                      ),
                    );
                  }}
                  style={[styles.nextButtonViewStyle, {marginLeft: wp('2%')}]}>
                  <Text style={styles.nextButtonTextStyle}>
                    {t('Profile.CompleteRisk.saveBTN')}
                  </Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  testID="@Button"
                  onPress={() => {
                    scrollFlatListToPosition(stepperCurrentIndex + 1);
                  }}
                  style={[styles.nextButtonViewStyle, {marginLeft: wp('2%')}]}>
                  <Text style={styles.nextButtonTextStyle}>
                    {t('Profile.CompleteRisk.nextBTN')}
                  </Text>
                </TouchableOpacity>
              )
            ) : (
              <View
                testID="@Button"
                style={[
                  styles.nextButtonViewStyle,
                  {marginLeft: wp('2%'), backgroundColor: 'translucent'},
                ]}
              />
            )}
          </View>
        </View>
      </ScrollView>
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
      color: stepStatus === 'finished' ? theme.WHITE : theme.YELLOW_VENUS,
      size: 10,
    };
  };

  const renderStepIndicator = (params: any) => (
    <Icon {...getStepIndicatorIconConfig(params)} />
  );

  const checkForAllAnswersGiven = currentIndex => {
    if (currentIndex === 0) {
      let count = 0;
      for (let i = 0; i < 3; i++) {
        const elements = questionOneOptionsList[i];
        for (let j = 0; j < elements.length; j++) {
          if (elements[j].selected) {
            count = count + 1;
            break;
          }
        }
      }
      return count === 3;
    } else if (currentIndex === 1) {
      let count = 0;
      for (let i = 0; i < questionTwoOptionsList.length; i++) {
        const elements = questionTwoOptionsList[i];
        for (let j = 0; j < elements.length; j++) {
          if (elements[j].selected) {
            count = count + 1;
            break;
          }
        }
      }
      return count === questionTwoOptionsList.length;
    } else if (currentIndex === 2) {
      let count = 0;
      for (let i = 0; i < questionThreeOptionsList.length; i++) {
        const elements = questionThreeOptionsList[i];
        for (let j = 0; j < elements.length; j++) {
          if (elements[j].selected) {
            count = count + 1;
            break;
          }
        }
      }
      return count === questionThreeOptionsList.length;
    }
  };
  let type;
  if (stepperCurrentIndex === 0) {
    // to step between different screens
    type = 'risk_bearing_capacity_income';
  } else if (stepperCurrentIndex === 1) {
    type = 'risk_bearing_capacity_assets';
  } else {
    type = 'risk_appetite';
  }
  return (
    <SafeAreaView style={{flex: 1}} testID="@CompleteRiskScreen">
      <View style={styles.container} testID="@CompleteRisk">
        <MyAppBar
          imageLeftStyle={{width: wp('12%')}}
          titleNameStyle={styles.headerTextStyle}
          titleName={t('Profile.CompleteRisk.header')}
          leftImage={require('../../resources/img/ic-back.png')}
          onLeftImagePress={() => navigation.goBack()}
          rightFirstImage={require('../../resources/img/ic-chat.png')}
        />
        <View>
          <FlatList
            ref={flatListRef}
            style={styles.flatListStyle}
            persistentScrollbar={true}
            onViewableItemsChanged={onViewableItemsChanged.current}
            viewabilityConfig={viewabilityConfig}
            horizontal={true}
            scrollEventThrottle={0}
            scrollEnabled={false}
            pagingEnabled={true}
            data={listArray}
            renderItem={renderItem}
          />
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
      textAlign: 'center',
      justifyContent: 'center',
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
      fontSize: FONT_SIZE_SMALL_15,
      marginVertical: hp('0.5%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    subHeaderTextStyle: {
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    sliderStyle: {
      alignSelf: 'center',
      marginTop: '2%',
    },
    sliderThumbStyle: {borderColor: theme.PRIMARY_TEXT_COLOR, borderWidth: 3},
    trackStyle: {height: 8, borderRadius: 10},
    sliderViewStyle: {
      flexDirection: 'row',
      justifyContent: 'space-between',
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
      backgroundColor: theme.YELLOW_VENUS,
      padding: wp('3.5%'),
      marginVertical: hp('1.8%'),
    },
    backButtonTextStyle: {
      color: theme.WHITE_DARK,
      fontSize: FONT_SIZE_SMALL_15,
      textTransform: 'uppercase',
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    nextButtonTextStyle: {
      color: theme.BLACK,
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
    questionTextStyler: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL_15,
      marginVertical: hp('0.8%'),
      padding: wp('1.5%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
      textAlign: 'right',
    },
    buttonContainer: {
      flexDirection: 'row',
      width: wp('95%'),
      alignSelf: 'center',
    },
    flatListStyle: {
      marginHorizontal: wp('2%'),
      height: hp('90%'),
      paddingBottom: Platform.OS === 'ios' ? hp('5%') : hp('0.5%'),
    },
    stepperContainer: {
      marginVertical: hp('1.8%'),
      marginHorizontal: -wp('18%'),
    },
    questionsContainer: {
      width: wp('96%'),
      paddingBottom: hp('10%'),
    },
    containerTable: {
      flex: 1,
      padding: 16,
      paddingTop: 30,
      backgroundColor: '#fff',
    },
    singleHead: {width: 80, height: 40, backgroundColor: '#c8e1ff'},
    head: {flex: 1, backgroundColor: '#c8e1ff'},
    title: {flex: 2, backgroundColor: '#f6f8fa'},
    titleText: {marginRight: 6, textAlign: 'right'},
    text: {textAlign: 'center'},
    btn: {
      width: 58,
      height: 18,
      marginLeft: 15,
      backgroundColor: '#c8e1ff',
      borderRadius: 2,
    },
    btnText: {textAlign: 'center'},
    headerTextStyle: {
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
    },
  });
