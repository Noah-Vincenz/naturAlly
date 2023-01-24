import React, { useState, useEffect, useCallback, useReducer } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Alert,
} from 'react-native';
import {
  FONT_WEIGHT_BOLD,
  FONT_SIZE_HEADING,
  FONT_WEIGHT_REGULAR,
} from 'resources/styles/typography';
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_STANDARD_SMALL,
} from '../../resources/styles/typography';
import {
  DARK_BACKGROUND,
  GREEN_DARK,
  GREY_DARK,
  GREY_EXTRA_DARK,
  WHITE_DARK,
} from '../../resources/styles/colours';
import { RadioButtonWithText, TableRadioButton } from '../../model/RadioButtons';
import { Table, Row, Rows } from 'react-native-table-component';
import {
  weightingsDict,
  questionFourOptions,
  questionOneOptions,
  questionThreeOptions,
  questionTwoOptions,
} from './util/EsgProfilingQuestionsData';
import { setAsyncStorage } from '../../util/StorageHelper';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';

export function EsgProfilingScreen({ navigation }) {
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

  // ESG Kategorien Fragen
  /*const onMultiSelectionRadioBtnClick = (item, setPoints, currentPoints, maxPoints) => {
    if (item.selected) {
      item.selected = false;
      setPoints(currentPoints - 1);
    } else if (currentPoints < maxPoints) {
      item.selected = true;
      setPoints(currentPoints + 1);
    }
  };

  const onSingleSelectionRadioBtnClick = (item, list, setList, setPoints) => {
    let updatedState = list.map((it) =>
      it.id === item.id
        ? { ...it, selected: true }
        : { ...it, selected: false }
    );
    setList(updatedState);
    setPoints(item.points);
  };*/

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

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.questionText}>{t('Profile.ESG.Question1.q')}</Text>
      {questionOneOptionsList.map(item => (
        <RadioButtonWithText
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
        </RadioButtonWithText>
      ))}
      <Text style={styles.questionText}>{t('Profile.ESG.Question2.q')}</Text>
      {questionTwoOptionsList.map(item => (
        <RadioButtonWithText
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
        </RadioButtonWithText>
      ))}
      <Text style={styles.questionText}>{t('Profile.ESG.Question3.q')}</Text>
      {questionThreeOptionsList.map(item => (
        <RadioButtonWithText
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
        </RadioButtonWithText>
      ))}
      <Text style={styles.questionText}>{t('Profile.ESG.Question4.q')}</Text>
      {questionFourOptionsList.map(item => (
        <RadioButtonWithText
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
        </RadioButtonWithText>
      ))}
      <TouchableOpacity
        style={
          doneDisabled ? styles.doneButtonDisabled : styles.doneButtonEnabled
        }
        disabled={doneDisabled}
        onPress={() => {
          var portfolioList = calculatePortfolio(
            overallPoints,
            questionOneOptionsList,
            questionThreeOptionsList,
          );
          navigation.navigate('ESG Profiling Outcome', {
            esgScore: overallPoints,
            portfolioList: portfolioList,
          });
        }}>
        <Text
          style={
            doneDisabled
              ? styles.doneButtonDisabledText
              : styles.doneButtonEnabledText
          }>
          {t('Profile.DoneBTN')}
        </Text>
      </TouchableOpacity>
    </ScrollView>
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
    it.id === item.id ? { ...it, selected: true } : { ...it, selected: false },
  );
  setList(updatedState);
  setPoints(item.points);
};

const calculatePortfolio = (
  overallPoints,
  questionOneOptions,
  questionThreeOptions,
) => {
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

const getStyles = theme =>
  StyleSheet.create({
    container: {
      padding: '2%',
      paddingTop: 0,
    },
    questionText: {
      fontSize: FONT_SIZE_STANDARD_SMALL,
      marginTop: '4%',
      marginBottom: '2%',
      color: theme.PRIMARY_TEXT_COLOR,
    },
    noteText: {
      fontSize: FONT_SIZE_STANDARD_SMALL,
      marginBottom: '2%',
      color: theme.SECONDARY_TEXT_COLOR,
    },
    radioButton: {
      backgroundColor: theme.PRIMARY_BUTTON_COLOR,
    },
    doneButtonEnabled: {
      alignSelf: 'center',
      width: '60%',
      padding: '1.5%',
      borderRadius: 10,
      marginVertical: '4%',
      backgroundColor: theme.PRIMARY_BUTTON_COLOR,
    },
    doneButtonDisabled: {
      alignSelf: 'center',
      width: '60%',
      padding: '1.5%',
      backgroundColor: theme.SECONDARY_BUTTON_COLOR,
      borderRadius: 10,
      marginVertical: '4%',
    },
    doneButtonEnabledText: {
      textAlign: 'center',
      fontSize: FONT_SIZE_HEADING,
      color: theme.BUTTON_TEXT_COLOR,
    },
    doneButtonDisabledText: {
      textAlign: 'center',
      fontSize: FONT_SIZE_HEADING,
      color: theme.BUTTON_TEXT_COLOR,
    },
  });
