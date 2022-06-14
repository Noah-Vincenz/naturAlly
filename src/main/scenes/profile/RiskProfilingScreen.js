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
import {Row, Rows, Table} from 'react-native-table-component';
import {useSelector} from 'react-redux';
import {
  getAllRiskProfileAnswer,
  insertRiskProfileAnswer,
} from '../../database/DatabaseConfig';
import {
  RadioButtonWithTextNew,
  TableRadioButton,
  TableRadioButtonNew,
} from '../../model/RadioButtons';
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_SMALL_12,
  FONT_SIZE_SMALL_15,
} from '../../resources/styles/typography';
import {
  questionFiveOptions,
  questionFourOptions,
  questionOneOptions,
  questionSevenOptions,
  questionSixOptions,
  questionThreeOptions,
  questionTwoOptions,
} from './util/RiskProfilingQuestionsData';
import {
  WHITE,
  STEPPER_GRAY,
  PRIMARY_ORANGE_DARK,
} from 'resources/styles/colours';
import {MyAppBar} from '../../components/MyAppBar';
import {setAsyncStorage} from '../../util/StorageHelper';
import {TableWrapper} from 'react-native-table-component';
import {Cell} from 'react-native-table-component';
import {Col} from 'react-native-table-component';
import {Cols} from 'react-native-table-component';

// create a component
export function RiskProfilingScreen({route, navigation}) {
  const [riskToleranceDisabled, setRiskToleranceDisabled] = useState(true);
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
  const [questionSixPoints, setQuestionSixPoints] = useState(null);
  const [questionSixOptionsList, setQuestionSixOptionsList] =
    useState(questionSixOptions);
  const [questionSevenPoints, setQuestionSevenPoints] = useState(null);
  const [questionSevenOptionsList, setQuestionSevenOptionsList] =
    useState(questionSevenOptions);
  const [doneDisabled, setDoneDisabled] = useState(true);
  const [timeHorizonScore, setTimeHorizonScore] = useState(null);
  const [riskToleranceScore, setRiskToleranceScore] = useState(null);
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const tableHead = [
    'Selection',
    'Average Annual Return',
    'Best-case',
    'Worst-case',
  ];
  const elementRadioButton = index => (
    <TableRadioButtonNew
      onPress={() =>
        // onRadioBtnClick(
        //   questionSevenOptionsList[index],
        //   questionSevenOptionsList,
        //   setQuestionSevenOptionsList,
        //   setQuestionSevenPoints,
        // )
        {
          onRadioBtnClick(
            questionSevenOptionsList[index],
            questionSevenOptionsList,
            setQuestionSevenOptionsList,
            setQuestionSevenPoints,
            7,
          );
          setupInsertData({
            questionId: 7,
            item: questionSevenOptionsList[index],
          });
        }
      }
      selected={questionSevenOptionsList[index].selected}
      key={questionSevenOptionsList[index].id}
    />
  );

  const tableData = [
    [
      elementRadioButton(0),
      elementRadioButton(1),
      elementRadioButton(2),
      elementRadioButton(3),
      elementRadioButton(4),
    ],
    ['7.2%', '9.0%', '10.4%', '11.7%', '12.5%'],
    ['16.3%', '25.0%', '33.6%', '42.8%', '50.0%'],
    ['-5.6%', '-12.1%', '-18.2%', '-24.0%', '-28.2%'],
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
  const listArray = [1, 2, 3, 4, 5, 6, 7];
  const [allAnswers, setAllAnswers] = useState(getAllRiskProfileAnswer());

  const setupInsertData = ({questionId, item}) => {
    const riskAnswerObject = {
      id: questionId,
      questionNumber: questionId,
      optionId: item.id,
      optionName: item.name,
      points: item.points,
    };
    try {
      insertRiskProfileAnswer(riskAnswerObject);
    } catch (error) {
      console.error(`${error}`);
    }
  };

  const callFetchSavedAnswers = async () => {
    let data = getAllRiskProfileAnswer();
    if (data) {
      setAllAnswers(data);
      setUpAnswersOfAllQuestions();
    }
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
      updateRiskToleranceDisabled(element.points, questionOnePoints);
    } else if (element.questionNumber === 2) {
      let updateStateTwo = updateOptionsState(questionTwoOptionsList, element);
      setQuestionTwoOptionsList(updateStateTwo);
      setQuestionTwoPoints(element.points);
      updateRiskToleranceDisabled(element.points, questionTwoPoints);
    } else if (element.questionNumber === 3) {
      let updateStateThree = updateOptionsState(
        questionThreeOptionsList,
        element,
      );
      setQuestionThreeOptionsList(updateStateThree);
      setQuestionThreePoints(element.points);
    } else if (element.questionNumber === 4) {
      let updateStateFour = updateOptionsState(
        questionFourOptionsList,
        element,
      );
      setQuestionFourOptionsList(updateStateFour);
      setQuestionFourPoints(element.points);
    } else if (element.questionNumber === 5) {
      let updateStateFive = updateOptionsState(
        questionFiveOptionsList,
        element,
      );
      setQuestionFiveOptionsList(updateStateFive);
      setQuestionFivePoints(element.points);
    } else if (element.questionNumber === 6) {
      let updateStateSix = updateOptionsState(questionSixOptionsList, element);
      setQuestionSixOptionsList(updateStateSix);
      setQuestionSixPoints(element.points);
    } else if (element.questionNumber === 7) {
      let updateStateSeven = updateOptionsState(
        questionSevenOptionsList,
        element,
      );
      setQuestionSevenOptionsList(updateStateSeven);
      setQuestionSevenPoints(element.points);
    }
  };

  const updateOptionsState = (optionList, element) => {
    return optionList.map(it =>
      it.id === element.optionId
        ? {...it, selected: true}
        : {...it, selected: false},
    );
  };

  const onRadioBtnClick = (item, list, setList, setPoints, questionId) => {
    let updatedState = list.map(it =>
      it.id === item.id ? {...it, selected: true} : {...it, selected: false},
    );
    setList(updatedState);
    setPoints(item.points);
  };

  // updating state is done asynchronously
  // this function gets triggered whenever one of the dependencies in the square brackets gets changed
  useEffect(() => {
    callFetchSavedAnswers();
    setDoneDisabled(
      questionOnePoints == null ||
        questionTwoPoints == null ||
        questionThreePoints == null ||
        questionFourPoints == null ||
        questionFivePoints == null ||
        questionSixPoints == null ||
        questionSevenPoints == null,
    );

    if (questionOnePoints != null && questionTwoPoints != null) {
      setTimeHorizonScore(questionOnePoints + questionTwoPoints);
    }
    if (
      questionThreePoints != null &&
      questionFourPoints != null &&
      questionFivePoints != null &&
      questionSixPoints != null
    ) {
      console.log(
        '@@RISK',
        questionThreePoints +
          questionFourPoints +
          questionFivePoints +
          questionSixPoints +
          questionSevenPoints,
      );
      setRiskToleranceScore(
        questionThreePoints +
          questionFourPoints +
          questionFivePoints +
          questionSixPoints +
          questionSevenPoints,
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    questionOnePoints,
    questionTwoPoints,
    questionThreePoints,
    questionFourPoints,
    questionFivePoints,
    questionSixPoints,
    questionSevenPoints,
  ]);

  const updateRiskToleranceDisabled = (updatedPoints, otherPoints) => {
    if (
      updatedPoints != null &&
      otherPoints != null &&
      updatedPoints + otherPoints > 2
    ) {
      setRiskToleranceDisabled(false);
    } else {
      setRiskToleranceDisabled(true);
    }
  };

  const renderItem = ({item}) => {
    return (
      <ScrollView key={`${item}`}>
        <View style={styles.questionsContainer}>
          {/* <Text style={styles.questionTextStyle}>{item.title}</Text> */}
          {renderTitle(item)}

          <View style={styles.modalContainer}>
            {item === 7 ? (
              <Text style={[styles.questionTextStyle]}>
                {t('Profile.Risk.Question7.note')}
              </Text>
            ) : (
              <View />
            )}
            {renderOptionsList(item)}
          </View>
        </View>
      </ScrollView>
    );
  };

  const renderOptionsList = optionItem => {
    switch (optionItem) {
      case 1:
        return questionOneOptionsList.map((item, index) => (
          <View>
            {index !== 0 ? <View style={styles.lineStyle} /> : <View />}
            <RadioButtonWithTextNew
              onPress={() => {
                onRadioBtnClick(
                  item,
                  questionOneOptionsList,
                  setQuestionOneOptionsList,
                  setQuestionOnePoints,
                  1,
                );
                setupInsertData({questionId: 1, item: item});
                updateRiskToleranceDisabled(item.points, questionTwoPoints);
              }}
              selected={item.selected}
              key={item.id}>
              {t(`Profile.Risk.Question1.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));
      case 2:
        return questionTwoOptionsList.map((item, index) => (
          <View>
            {index !== 0 ? <View style={styles.lineStyle} /> : <View />}
            <RadioButtonWithTextNew
              onPress={() => {
                onRadioBtnClick(
                  item,
                  questionTwoOptionsList,
                  setQuestionTwoOptionsList,
                  setQuestionTwoPoints,
                  2,
                );
                setupInsertData({questionId: 2, item: item});
                updateRiskToleranceDisabled(item.points, questionOnePoints);
              }}
              selected={item.selected}
              key={item.id}>
              {t(`Profile.Risk.Question2.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));
      case 3:
        return questionThreeOptionsList.map((item, index) => (
          <View>
            {index !== 0 ? <View style={styles.lineStyle} /> : <View />}
            <RadioButtonWithTextNew
              onPress={() => {
                onRadioBtnClick(
                  item,
                  questionThreeOptionsList,
                  setQuestionThreeOptionsList,
                  setQuestionThreePoints,
                  3,
                );
                setupInsertData({questionId: 3, item: item});
              }}
              selected={item.selected}
              key={item.id}
              disabled={riskToleranceDisabled === true}>
              {t(`Profile.Risk.Question3.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));
      case 4:
        return questionFourOptionsList.map((item, index) => (
          <View>
            {index !== 0 ? <View style={styles.lineStyle} /> : <View />}
            <RadioButtonWithTextNew
              onPress={() => {
                onRadioBtnClick(
                  item,
                  questionFourOptionsList,
                  setQuestionFourOptionsList,
                  setQuestionFourPoints,
                  4,
                );
                setupInsertData({questionId: 4, item: item});
              }}
              selected={item.selected}
              key={item.id}
              disabled={riskToleranceDisabled === true}>
              {t(`Profile.Risk.Question4.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));
      case 5:
        return questionFiveOptionsList.map((item, index) => (
          <View>
            {index !== 0 ? <View style={styles.lineStyle} /> : <View />}
            <RadioButtonWithTextNew
              onPress={() => {
                onRadioBtnClick(
                  item,
                  questionFiveOptionsList,
                  setQuestionFiveOptionsList,
                  setQuestionFivePoints,
                  5,
                );
                setupInsertData({questionId: 5, item: item});
              }}
              selected={item.selected}
              key={item.id}
              disabled={riskToleranceDisabled === true}>
              {t(`Profile.Risk.Question5.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));
      case 6:
        return questionSixOptionsList.map((item, index) => (
          <View>
            {index !== 0 ? <View style={styles.lineStyle} /> : <View />}
            <RadioButtonWithTextNew
              onPress={() => {
                onRadioBtnClick(
                  item,
                  questionSixOptionsList,
                  setQuestionSixOptionsList,
                  setQuestionSixPoints,
                  6,
                );
                setupInsertData({questionId: 6, item: item});
              }}
              selected={item.selected}
              key={item.id}
              disabled={riskToleranceDisabled === true}>
              {t(`Profile.Risk.Question6.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));
      case 7:
        return (
          <ScrollView>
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
              {/* Right Wrapper */}
              <TableWrapper style={{flex: 1}}>
                <Cols
                  data={tableData}
                  heightArr={[40, 40, 40, 40, 40]}
                  flexArr={[1, 1.2, 1.2, 1.2]}
                  textStyle={styles.tableRowText}
                />
              </TableWrapper>
            </Table>
          </ScrollView>
          // <Table borderStyle={styles.tableBorder}>
          //   <Row
          //     data={tableHead}
          //     flexArr={[1, 1.2, 1.2, 1.2]}
          //     onPress={() => console.log('Clickable')}
          //     style={styles.tableHead}
          //     textStyle={styles.tableHeadText}
          //   />
          //   {tableData.map((rowData, index) => (
          //     <TableWrapper key={index} style={styles.row}>
          //       {rowData.map((cellData, cellIndex) => (
          //         <Cell
          //           key={cellIndex}
          //           data={
          //             cellIndex === 0
          //               ? elementRadioButton(cellData, index)
          //               : cellData
          //           }
          //           textStyle={styles.tableHeadText}
          //         />
          //       ))}
          //     </TableWrapper>
          //   ))}
          // </Table>
        );

      default:
        return <View />;
    }
  };
  const renderTitle = item => {
    const key = `Profile.Risk.Question${item}.q`;

    return <Text style={styles.questionTextStyle}>{t(key)}</Text>;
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
    const iconConfig = {
      name: 'check',
      color: stepStatus === 'finished' ? theme.WHITE : theme.YELLOW_VENUS,
      size: 10,
    };

    return iconConfig;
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
      for (let i = 0; i < questionFourOptionsList.length; i++) {
        if (questionFourOptionsList[i].selected) {
          isSelected = true;
          break;
        }
      }
      return isSelected;
    } else if (currentIndex === 4) {
      for (let i = 0; i < questionFiveOptionsList.length; i++) {
        if (questionFiveOptionsList[i].selected) {
          isSelected = true;
          break;
        }
      }
      return isSelected;
    } else if (currentIndex === 5) {
      for (let i = 0; i < questionSixOptionsList.length; i++) {
        if (questionSixOptionsList[i].selected) {
          isSelected = true;
          break;
        }
      }
      return isSelected;
    } else if (currentIndex === 6) {
      for (let i = 0; i < questionSevenOptionsList.length; i++) {
        if (questionSevenOptionsList[i].selected) {
          isSelected = true;
          break;
        }
      }
      return isSelected;
    }
  };
  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={styles.container}>
        <MyAppBar
          imageLeftStyle={{width: wp('12%')}}
          titleName={t('Profile.Risk.header')}
          leftImage={require('../../resources/img/ic-back.png')}
          onLeftImagePress={() => navigation.goBack()}
          rightFirstImage={require('../../resources/img/ic-chat.png')}
        />
        <View>
          <View style={styles.subContainer}>
            <Text style={styles.whiteTextStyle}>
              {t('Profile.Risk.header')}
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
          {riskToleranceDisabled && (
            <Text style={styles.noteText}>{t('Profile.Risk.LowScoreMSG')}</Text>
          )}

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
                  {t('Profile.Risk.backBTN')}
                </Text>
              </TouchableOpacity>
            )}
            {stepperCurrentIndex === listArray.length - 1 ? (
              <TouchableOpacity
                onPress={() => {
                  setAsyncStorage('riskProfilingScore', timeHorizonScore + '');
                  navigation.navigate('ImpactScreen', {
                    timeHorizonScore: timeHorizonScore,
                    riskToleranceScore: riskToleranceScore,
                  });
                }}
                style={[styles.nextButtonViewStyle, {marginLeft: wp('2%')}]}>
                <Text style={styles.nextButtonTextStyle}>
                  {t('Profile.Risk.saveBTN')}
                </Text>
              </TouchableOpacity>
            ) : stepperCurrentIndex === 1 && riskToleranceDisabled ? (
              checkForAllAnswersGiven(stepperCurrentIndex) ? (
                <TouchableOpacity
                  onPress={() => {
                    setAsyncStorage(
                      'riskProfilingScore',
                      timeHorizonScore + '',
                    );
                    navigation.navigate('ImpactScreen', {
                      timeHorizonScore: timeHorizonScore,
                      riskToleranceScore: riskToleranceScore,
                    });
                  }}
                  style={[styles.nextButtonViewStyle, {marginLeft: wp('2%')}]}>
                  <Text style={styles.nextButtonTextStyle}>
                    {t('Profile.Risk.saveBTN')}
                  </Text>
                </TouchableOpacity>
              ) : (
                <View
                  style={[
                    styles.nextButtonViewStyle,
                    {marginLeft: wp('2%'), backgroundColor: 'translucent'},
                  ]}
                />
              )
            ) : checkForAllAnswersGiven(stepperCurrentIndex) ? (
              <TouchableOpacity
                onPress={() => {
                  scrollFlatListToPosition(stepperCurrentIndex + 1);
                }}
                style={[styles.nextButtonViewStyle, {marginLeft: wp('2%')}]}>
                <Text style={styles.nextButtonTextStyle}>
                  {t('Profile.Risk.nextBTN')}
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
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL,
      marginVertical: hp('0.5%'),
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
      backgroundColor: theme.YELLOW_VENUS,
      padding: wp('3.5%'),
      marginVertical: hp('1.8%'),
    },
    backButtonTextStyle: {
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
      textTransform: 'uppercase',
    },
    nextButtonTextStyle: {
      color: theme.BLACK,
      fontSize: FONT_SIZE_SMALL_15,
      textTransform: 'uppercase',
    },

    questionTextStyle: {
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
      marginVertical: hp('0.8%'),
      padding: wp('1.5%'),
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
  });
