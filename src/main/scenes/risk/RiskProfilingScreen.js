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
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {Row, Table, TableWrapper, Cols} from 'react-native-table-component';
import {useDispatch, useSelector} from 'react-redux';
import {
  deleteRiskProfileAnswer,
  getAllRiskProfileAnswer, insertESGProfileAnswerFromDb,
  insertRiskProfileAnswer, insertRiskProfileAnswerFromDb,
} from '../../database/DatabaseConfig';
import {
  RadioButtonWithTextNew,
  TableRadioButtonNew,
} from '../../model/RadioButtons';
import {
  FONT_SIZE_SMALL,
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
} from '../profile/util/RiskProfilingQuestionsData';

import {MyAppBar} from '../../components/MyAppBar';
import {FONT_FAMILY_NETTO_PRO} from '../../resources/styles/fontfamily';
import {updateUserDetailsAction} from '../../state/user/action-creator';
import {
  isSrri1,
  isSrri2,
  isSrri3,
  isSrri4,
  isSrri5,
} from '../profile/util/RiskProfilingCalculation';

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
  const {userVenusSection} = route.params;

  const [allAnswers, setAllAnswers] = useState(
    userVenusSection.riskProfileAssessment
      ? userVenusSection.riskProfileAssessment
      : [],
  );
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const tableHead = ['', 'Average Annual Return', 'Best Case', 'Worst Case'];
  const elementRadioButton = index => (
    <TableRadioButtonNew
      onPress={() => {
        onRadioBtnClick(
          questionSevenOptionsList[index],
          questionSevenOptionsList,
          setQuestionSevenOptionsList,
          setQuestionSevenPoints,
          7,
        );
        setupAndInsertData({
          questionId: 7,
          item: questionSevenOptionsList[index],
        });
      }}
      selected={questionSevenOptionsList[index].selected}
      key={questionSevenOptionsList[index].id}
      colour="venus"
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

  const flatListRef = useRef();
  const listArray = [1, 2, 3, 4, 5, 6, 7];

  const setupAndInsertData = ({questionId, item}) => {
    const riskAnswerObject = {
      id: item.id,
      questionNumber: questionId,
      optionId: item.id,
      optionName: item.name,
      points: item.points,
    };
    if (!item.selected) {
      deleteRiskProfileAnswer(questionId, item.id);
    } else {
      insertRiskProfileAnswer(riskAnswerObject);
    }
  };

  const callFetchSavedAnswers = async () => {
    let data = getAllRiskProfileAnswer();
    if (data && data.length > 0) {
      setAllAnswers(data);
    } else {
      // if no data in realm storage we will use DB data
      if (userVenusSection.riskProfileAssessment) {
        // if DB data is present then 1) copy all the data into realm 1 by 1 and 2) set the data state to be this data
        userVenusSection.riskProfileAssessment.forEach(elem => {
          insertRiskProfileAnswerFromDb(elem);
        });
        setAllAnswers(userVenusSection.riskProfileAssessment);
      } else {
        setAllAnswers([]);
      }
    }
    setUpSelectionsOfAllQuestions();
  };

  const setUpSelectionsOfAllQuestions = () => {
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

  const getRiskProfileScore = () => {
    if (isSrri1(timeHorizonScore, riskToleranceScore)) {
      return 1;
    } else if (isSrri2(timeHorizonScore, riskToleranceScore)) {
      return 2;
    } else if (isSrri3(timeHorizonScore, riskToleranceScore)) {
      return 3;
    } else if (isSrri4(timeHorizonScore, riskToleranceScore)) {
      return 4;
    } else if (isSrri5(timeHorizonScore, riskToleranceScore)) {
      return 5;
    } else {
      console.warn(
        `could not calculate risk profile from timeHorizonScore [${timeHorizonScore}] riskToleranceScore [${riskToleranceScore}]; setting to -`,
      );
      return '-';
    }
  };

  const onRadioBtnClick = (item, list, setList, setPoints, questionId) => {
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

  // updating state is done asynchronously
  // this function gets triggered whenever one of the dependencies in the square brackets gets changed
  useEffect(() => {
    callFetchSavedAnswers().then(r => {
      setDoneDisabled(
        questionOnePoints === null ||
          questionTwoPoints === null ||
          questionThreePoints === null ||
          questionFourPoints === null ||
          questionFivePoints === null ||
          questionSixPoints === null ||
          questionSevenPoints === null,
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
        setRiskToleranceScore(
          questionThreePoints +
            questionFourPoints +
            questionFivePoints +
            questionSixPoints +
            questionSevenPoints,
        );
      }
    });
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

  const generateKey = pre => {
    return `${pre}_${new Date().getTime()}`;
  };

  const renderItem = ({item}) => {
    return (
      <ScrollView key={`${item}`}>
        <View
          key={generateKey(`mainView${item}`)}
          style={styles.questionsContainer}>
          {renderTitle(item)}
          <View
            key={generateKey(`mainSubView${item}`)}
            style={styles.modalContainer}>
            {renderOptionsList(item)}
          </View>
          {item === 7 && (
            <View
              key={generateKey(`mainView7${item}`)}
              style={styles.buttonContainer}>
              {checkForAllAnswersGiven() ? (
                <TouchableOpacity
                  onPress={() => {
                    const answersToBeSavedFromRealm = getAllRiskProfileAnswer();
                    console.log('updating DB with', answersToBeSavedFromRealm);
                    userVenusSection.riskProfileAssessment =
                      answersToBeSavedFromRealm;
                    userVenusSection.riskProfileScore = getRiskProfileScore();
                    userVenusSection.riskProfileCompleted = true;
                    dispatch(
                      updateUserDetailsAction(
                        {
                          venusSection: userVenusSection,
                        },
                        apiResponseStatus => {
                          if (apiResponseStatus && apiResponseStatus === 204) {
                            console.debug('Successfully updated user data from RiskProfilingScreen');
                          } else {
                            console.debug('Failed to update user data from RiskProfilingScreen');
                          }
                          navigation.navigate('RiskScreen', {
                            isSuccessModalVisible: true,
                          });
                        },
                      ),
                    );
                  }}
                  style={doneDisabled ? [styles.nextButtonViewStyleDisabled, {marginLeft: wp('2%')}] : [styles.nextButtonViewStyle, {marginLeft: wp('2%')}]}
                  disabled={doneDisabled}>
                  <Text style={doneDisabled ? styles.nextButtonTextStyleDisabled : styles.nextButtonTextStyle}>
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
              )}
            </View>
          )}
        </View>
      </ScrollView>
    );
  };

  const renderOptionsList = optionItem => {
    switch (optionItem) {
      case 1:
        return questionOneOptionsList.map((item, index) => (
          <View
            key={generateKey(`renderOptions1${item}${optionItem}${index}`)}
            testID="@RiskOptionList">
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
                setupAndInsertData({questionId: 1, item: item});
                updateRiskToleranceDisabled(item.points, questionTwoPoints);
              }}
              selected={item.selected}
              colour="venus"
              key={item.id}>
              {t(`Profile.Risk.Question1.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));
      case 2:
        return questionTwoOptionsList.map((item, index) => (
          <View key={generateKey(`renderOptions2${item}${optionItem}${index}`)}>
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
                setupAndInsertData({questionId: 2, item: item});
                updateRiskToleranceDisabled(item.points, questionOnePoints);
              }}
              selected={item.selected}
              colour="venus"
              key={item.id}>
              {t(`Profile.Risk.Question2.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));
      case 3:
        return questionThreeOptionsList.map((item, index) => (
          <View key={generateKey(`renderOptions3${item}${optionItem}${index}`)}>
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
                setupAndInsertData({questionId: 3, item: item});
              }}
              selected={item.selected}
              colour="venus"
              key={item.id}
              disabled={riskToleranceDisabled === true}>
              {t(`Profile.Risk.Question3.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));
      case 4:
        return questionFourOptionsList.map((item, index) => (
          <View key={generateKey(`renderOptions4${item}${optionItem}${index}`)}>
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
                setupAndInsertData({questionId: 4, item: item});
              }}
              selected={item.selected}
              colour="venus"
              key={item.id}
              disabled={riskToleranceDisabled === true}>
              {t(`Profile.Risk.Question4.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));
      case 5:
        return questionFiveOptionsList.map((item, index) => (
          <View key={generateKey(`renderOptions5${item}${optionItem}${index}`)}>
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
                setupAndInsertData({questionId: 5, item: item});
              }}
              selected={item.selected}
              colour="venus"
              key={item.id}
              disabled={riskToleranceDisabled === true}>
              {t(`Profile.Risk.Question5.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));
      case 6:
        return questionSixOptionsList.map((item, index) => (
          <View key={generateKey(`renderOptions6${item}${optionItem}${index}`)}>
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
                setupAndInsertData({questionId: 6, item: item});
              }}
              selected={item.selected}
              colour="venus"
              key={item.id}
              disabled={riskToleranceDisabled === true}>
              {t(`Profile.Risk.Question6.${item.name}`)}
            </RadioButtonWithTextNew>
          </View>
        ));
      case 7:
        return (
          <ScrollView key={generateKey(`renderOptions7${optionItem}`)}>
            <Table
              style={{flexDirection: 'column'}}
              borderStyle={{borderWidth: 1}}>
              <Row
                data={tableHead}
                flexArr={[0.8, 1.2, 1.2, 1.2]}
                onPress={() => console.log('Clickable')}
                style={styles.tableHead}
                textStyle={styles.tableHeadText}
              />
              <TableWrapper style={{flex: 1}}>
                <Cols
                  data={tableData}
                  heightArr={[40, 40, 40, 40, 40]}
                  flexArr={[0.8, 1.2, 1.2, 1.2]}
                  textStyle={styles.tableRowText}
                />
              </TableWrapper>
            </Table>
          </ScrollView>
        );

      default:
        return <View />;
    }
  };

  const renderTitle = item => {
    const key = `Profile.Risk.Question${item}.q`;

    return (
      <View key={generateKey(`title${item}`)}>
        <View style={{flexDirection: 'row'}}>
          <Text style={styles.questionTextStyle}>{`${item}.`}</Text>
          <Text style={[styles.questionTextStyle, {flex: 1}]}>{t(key)}</Text>
        </View>
        {item === 7 ? (
          <View style={{flexDirection: 'row'}}>
            <Text style={styles.questionTextStyle}>{'     '}</Text>
            <Text style={[styles.noteText, {flex: 1}]}>
              {t('Profile.Risk.Question7.note')}
            </Text>
          </View>
        ) : (
          <View />
        )}
      </View>
    );
  };

  const checkForAllAnswersGiven = () => {
    let isSelected = false;
    let count = 0;
    for (let j = 0; j < 7; j++) {
      const currentIndex = j;
      if (currentIndex === 0) {
        for (let i = 0; i < questionOneOptionsList.length; i++) {
          if (questionOneOptionsList[i].selected) {
            isSelected = true;
            count = count + 1;
            break;
          }
        }
        return isSelected;
      } else if (currentIndex === 1) {
        for (let i = 0; i < questionTwoOptionsList.length; i++) {
          if (questionTwoOptionsList[i].selected) {
            isSelected = true;
            count = count + 1;
            break;
          }
        }
        return isSelected;
      } else if (currentIndex === 2) {
        for (let i = 0; i < questionThreeOptionsList.length; i++) {
          if (questionThreeOptionsList[i].selected) {
            isSelected = true;
            count = count + 1;
            break;
          }
        }
        return isSelected;
      } else if (currentIndex === 3) {
        for (let i = 0; i < questionFourOptionsList.length; i++) {
          if (questionFourOptionsList[i].selected) {
            isSelected = true;
            count = count + 1;
            break;
          }
        }
        return isSelected;
      } else if (currentIndex === 4) {
        for (let i = 0; i < questionFiveOptionsList.length; i++) {
          if (questionFiveOptionsList[i].selected) {
            isSelected = true;
            count = count + 1;
            break;
          }
        }
        return isSelected;
      } else if (currentIndex === 5) {
        for (let i = 0; i < questionSixOptionsList.length; i++) {
          if (questionSixOptionsList[i].selected) {
            isSelected = true;
            count = count + 1;
            break;
          }
        }
        return isSelected;
      } else if (currentIndex === 6) {
        for (let i = 0; i < questionSevenOptionsList.length; i++) {
          if (questionSevenOptionsList[i].selected) {
            isSelected = true;
            count = count + 1;
            break;
          }
        }
        return isSelected;
      }
    }
    return count === 7;
  };

  return (
    <SafeAreaView style={{flex: 1}} testID="@RiskProfileScreen">
      <View style={styles.container} testID="@RiskProfile">
        <MyAppBar
          imageLeftStyle={{width: wp('12%')}}
          titleNameStyle={styles.headerTextStyle}
          titleName={t('Profile.Risk.header')}
          leftImage={require('../../resources/img/ic-back.png')}
          onLeftImagePress={() => navigation.goBack()}
          rightFirstImage={require('../../resources/img/ic-chat.png')}
        />
        <View>
          <FlatList
            ref={flatListRef}
            style={styles.flatListStyle}
            persistentScrollbar={true}
            horizontal={false}
            scrollEnabled={true}
            pagingEnabled={false}
            data={listArray}
            ListHeaderComponent={() => (
              <View style={styles.subContainer}>
                <Text style={styles.whiteTextStyle}>
                  {t('Profile.Risk.header')}
                </Text>
              </View>
            )}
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
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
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
      margin: wp('1%'),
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
      paddingHorizontal: hp('1%'),
      paddingVertical: wp('3%'),
    },
    whiteTextStyle: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL,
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
      backgroundColor: theme.YELLOW_VENUS,
      padding: wp('3.5%'),
      marginVertical: hp('1.8%'),
    },
    nextButtonViewStyleDisabled: {
      flex: 1,
      borderRadius: 8,
      alignItems: 'center',
      backgroundColor: theme.LIGHT_BUTTON_COLOR,
      padding: wp('3.5%'),
      marginVertical: hp('1.8%'),
    },
    backButtonTextStyle: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL_15,
      textTransform: 'uppercase',
    },
    nextButtonTextStyle: {
      color: theme.BLACK,
      fontSize: FONT_SIZE_SMALL_15,
      textTransform: 'uppercase',
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    nextButtonTextStyleDisabled: {
      color: theme.WHITE,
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
      flexDirection: 'row',
      width: wp('95%'),
      alignSelf: 'center',
      paddingBottom: hp('3%'),
    },
    flatListStyle: {
      marginHorizontal: wp('2%'),
      height: hp('80%'),
      paddingBottom: Platform.OS === 'ios' ? hp('5%') : hp('0.5%'),
    },
    stepperContainer: {
      marginVertical: hp('1.8%'),
      width: wp('95%'),
    },
    questionsContainer: {
      width: wp('96%'),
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
