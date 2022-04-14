import React, {useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {Icon} from 'react-native-elements';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import StepIndicator from 'react-native-step-indicator';
import {useSelector} from 'react-redux';
import {RadioButtonWithTextNew} from '../../model/RadioButtons';
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_SMALL_15,
} from '../../resources/styles/typography';
import {
  questionFourOptions,
  questionOneOptions,
  questionThreeOptions,
  questionTwoOptions,
  weightingsDict,
} from './util/EsgProfilingQuestionsData';

export function EsgProfilingNewScreen({navigation}) {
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
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const listArray = [1, 2, 3, 4];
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
    stepStrokeUnFinishedColor: '#aaaaaa',
    separatorFinishedColor: theme.PRIMARY_BUTTON_COLOR,
    separatorUnFinishedColor: '#aaaaaa',
    stepIndicatorFinishedColor: theme.PRIMARY_BUTTON_COLOR,
    stepIndicatorUnFinishedColor: '#ffffff',
    stepIndicatorCurrentColor: '#ffffff',
    stepIndicatorLabelFontSize: 13,
    currentStepIndicatorLabelFontSize: 15,
    stepIndicatorLabelCurrentColor: 'aqua',
    stepIndicatorLabelFinishedColor: '#ffffff',
    stepIndicatorLabelUnFinishedColor: '#aaaaaa',
    labelColor: theme.PRIMARY_BACKGROUND_COLOR,
    labelSize: 12,
    currentStepLabelColor: theme.PRIMARY_BUTTON_COLOR,
  };
  const flatListRef = useRef();

  // updating state is done asynchronously
  // this function gets triggered whenever one of the dependencies in the square brackets gets changed
  useEffect(() => {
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

  const renderItem = ({item}) => {
    return (
      <View style={styles.questionsContainer}>
        {renderTitle(item)}
        <ScrollView>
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
        </ScrollView>
      </View>
    );
  };

  const renderOptionsList = optionsItem => {
    switch (optionsItem) {
      case 1:
        return questionOneOptionsList.map(item => (
          <RadioButtonWithTextNew
            onPress={() => {
              onMultiSelectionRadioBtnClick(
                item,
                setQuestionOnePoints,
                questionOnePoints,
                5,
              );
            }}
            selected={item.selected}
            key={item.id}>
            {t(`Profile.ESG.Question1.${item.name}`)}
          </RadioButtonWithTextNew>
        ));

      case 2:
        return questionTwoOptionsList.map(item => (
          <RadioButtonWithTextNew
            onPress={() => {
              onSingleSelectionRadioBtnClick(
                item,
                questionTwoOptionsList,
                setQuestionTwoOptionsList,
                setQuestionTwoPoints,
              );
            }}
            selected={item.selected}
            key={item.id}>
            {t(`Profile.ESG.Question2.${item.name}`)}
          </RadioButtonWithTextNew>
        ));
      case 3:
        return questionThreeOptionsList.map(item => (
          <RadioButtonWithTextNew
            onPress={() => {
              onMultiSelectionRadioBtnClick(
                item,
                setQuestionThreePoints,
                questionThreePoints,
                7,
              );
            }}
            selected={item.selected}
            key={item.id}>
            {t(`Profile.ESG.Question3.${item.name}`)}
          </RadioButtonWithTextNew>
        ));
      case 4:
        return questionFourOptionsList.map(item => (
          <RadioButtonWithTextNew
            onPress={() => {
              onSingleSelectionRadioBtnClick(
                item,
                questionFourOptionsList,
                setQuestionFourOptionsList,
                setQuestionFourPoints,
              );
            }}
            selected={item.selected}
            key={item.id}>
            {t(`Profile.ESG.Question4.${item.name}`)}
          </RadioButtonWithTextNew>
        ));

      default:
        return <View />;
    }
  };
  const renderTitle = item => {
    const key = `Profile.ESG.Question${item}.q`;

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
      name: 'done',
      color: stepStatus === 'finished' ? '#ffffff' : '#fe7013',
      size: 15,
    };

    return iconConfig;
  };

  const renderStepIndicator = (params: any) => (
    <Icon {...getStepIndicatorIconConfig(params)} />
  );

  return (
    <View style={styles.container}>
      <View>
        <View style={styles.subContainer}>
          <Text style={styles.whiteTextStyle}>
            {t('Profile.ESG.completeYourProfileText')}
          </Text>
          <Text style={styles.subHeaderTextStyle}>
            {t('Profile.ESG.educationKnowledgeExperienceText')}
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

        <View style={styles.flatListContainer}>
          <FlatList
            ref={flatListRef}
            style={styles.flatListStyle}
            persistentScrollbar={true}
            onViewableItemsChanged={onViewableItemsChanged.current}
            viewabilityConfig={viewabilityConfig}
            horizontal={true}
            scrollEventThrottle={0}
            pagingEnabled={true}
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
              onPress={() => {
                scrollFlatListToPosition(stepperCurrentIndex - 1);
              }}
              style={[
                styles.nextButtonViewStyle,
                {backgroundColor: theme.SECONDARY_TEXT_COLOR},
              ]}>
              <Text style={styles.nextButtonTextStyle}>
                {t('Profile.ESG.backBTN')}
              </Text>
            </TouchableOpacity>
          )}
          {stepperCurrentIndex === listArray.length - 1 ? (
            <TouchableOpacity
              onPress={() => {
                var portfolioList = calculatePortfolio(overallPoints);
                navigation.navigate('ESG Profiling Outcome', {
                  esgScore: overallPoints,
                  portfolioList: portfolioList,
                });
              }}
              style={[styles.nextButtonViewStyle, {marginLeft: wp('2%')}]}>
              <Text style={styles.nextButtonTextStyle}>
                {t('Profile.ESG.saveBTN')}
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={() => {
                scrollFlatListToPosition(stepperCurrentIndex + 1);
              }}
              style={[styles.nextButtonViewStyle, {marginLeft: wp('2%')}]}>
              <Text style={styles.nextButtonTextStyle}>
                {t('Profile.ESG.nextBTN')}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>

    // <TouchableOpacity style={doneDisabled ? styles.doneButtonDisabled : styles.doneButtonEnabled} disabled={doneDisabled} onPress={() =>}>
    //   <Text style={doneDisabled ? styles.doneButtonDisabledText : styles.doneButtonEnabledText}>{t("Profile.DoneBTN")}</Text>
    // </TouchableOpacity>
  );
}

// ESG Kategorien Fragen
const onMultiSelectionRadioBtnClick = (
  item,
  setPoints,
  currentPoints,
  maxPoints,
) => {
  if (item.selected) {
    item.selected = false;
    setPoints(currentPoints - 1);
  } else if (currentPoints < maxPoints) {
    item.selected = true;
    setPoints(currentPoints + 1);
  }
};

const onSingleSelectionRadioBtnClick = (item, list, setList, setPoints) => {
  let updatedState = list.map(it =>
    it.id === item.id ? {...it, selected: true} : {...it, selected: false},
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
      backgroundColor: theme.PRIMARY_BORDER_COLOR,
      padding: wp('1%'),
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
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
      textTransform: 'uppercase',
    },
    questionsContainer: {
      width: wp('96%'),
    },
    questionTextStyle: {
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
      marginVertical: hp('0.8%'),
      padding: wp('1.5%'),
    },
    buttonContainer: {
      flexDirection: 'row',
      width: wp('95%'),
      alignSelf: 'center',
    },
    flatListStyle: {
      marginHorizontal: wp('2%'),
    },
    flatListContainer: {
      height: hp('65%'),
    },
    stepperContainer: {
      marginVertical: hp('1.8%'),
      width: wp('95%'),
    },
  });
