import React, { useState, useEffect, useCallback, useReducer } from 'react';
import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR } from 'resources/styles/typography';
import { FONT_SIZE_SMALL, FONT_SIZE_STANDARD_SMALL } from '../../resources/styles/typography';
import { DARK_BACKGROUND, GREEN_DARK, GREY_DARK, GREY_EXTRA_DARK, WHITE_DARK } from '../../resources/styles/colours';
import { RadioButtonWithText, TableRadioButton } from '../../model/RadioButtons';
import { Table, Row, Rows } from 'react-native-table-component';
import { questionFiveOptions, questionFourOptions, questionOneOptions, questionSevenOptions, questionSixOptions, questionThreeOptions, questionTwoOptions } from './util/RiskProfilingQuestionsData';
import { useTranslation } from 'react-i18next';
import { useSelector,useDispatch } from 'react-redux';

export function RiskProfilingScreen({ navigation }) {
  const [riskToleranceDisabled, setRiskToleranceDisabled] = useState(true);
  const [questionOnePoints, setQuestionOnePoints] = useState(null);
  const [questionOneOptionsList, setQuestionOneOptionsList] = useState(questionOneOptions);
  const [questionTwoPoints, setQuestionTwoPoints] = useState(null);
  const [questionTwoOptionsList, setQuestionTwoOptionsList] = useState(questionTwoOptions);
  const [questionThreePoints, setQuestionThreePoints] = useState(null);
  const [questionThreeOptionsList, setQuestionThreeOptionsList] = useState(questionThreeOptions);
  const [questionFourPoints, setQuestionFourPoints] = useState(null);
  const [questionFourOptionsList, setQuestionFourOptionsList] = useState(questionFourOptions);
  const [questionFivePoints, setQuestionFivePoints] = useState(null);
  const [questionFiveOptionsList, setQuestionFiveOptionsList] = useState(questionFiveOptions);
  const [questionSixPoints, setQuestionSixPoints] = useState(null);
  const [questionSixOptionsList, setQuestionSixOptionsList] = useState(questionSixOptions);
  const [questionSevenPoints, setQuestionSevenPoints] = useState(null);
  const [questionSevenOptionsList, setQuestionSevenOptionsList] = useState(questionSevenOptions);
  const [doneDisabled, setDoneDisabled] = useState(true);
  const [timeHorizonScore, setTimeHorizonScore] =  useState(null);
  const [riskToleranceScore, setRiskToleranceScore] =  useState(null);
  const { t } = useTranslation();
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme)
  const tableHead = [t("Profile.Risk.Question7.s1"), t("Profile.Risk.Question7.s2"), t("Profile.Risk.Question7.s3"), t("Profile.Risk.Question7.s4")];
  const tableData = [
    [<TableRadioButton
      onPress={() => onRadioBtnClick(questionSevenOptionsList[0], questionSevenOptionsList, setQuestionSevenOptionsList, setQuestionSevenPoints)}
      selected={questionSevenOptionsList[0].selected}
      key={questionSevenOptionsList[0].id}
    />, '7.2%', '16.3%', '-5.6%'],
    [<TableRadioButton
      onPress={() => onRadioBtnClick(questionSevenOptionsList[1], questionSevenOptionsList, setQuestionSevenOptionsList, setQuestionSevenPoints)}
      selected={questionSevenOptionsList[1].selected}
      key={questionSevenOptionsList[1].id}
    />, '9.0%', '25.0%', '-12.1%'],
    [<TableRadioButton
      onPress={() => onRadioBtnClick(questionSevenOptionsList[2], questionSevenOptionsList, setQuestionSevenOptionsList, setQuestionSevenPoints)}
      selected={questionSevenOptionsList[2].selected}
      key={questionSevenOptionsList[2].id}
    />, '10.4%', '33.6%', '-18.2%'],
    [<TableRadioButton
      onPress={() => onRadioBtnClick(questionSevenOptionsList[3], questionSevenOptionsList, setQuestionSevenOptionsList, setQuestionSevenPoints)}
      selected={questionSevenOptionsList[3].selected}
      key={questionSevenOptionsList[3].id}
    />, '11.7%', '42.8%', '-24.0%'],
    [<TableRadioButton
      onPress={() => onRadioBtnClick(questionSevenOptionsList[4], questionSevenOptionsList, setQuestionSevenOptionsList, setQuestionSevenPoints)}
      selected={questionSevenOptionsList[4].selected}
      key={questionSevenOptionsList[4].id}
      style={styles.radioButton}
    />, '12.5%', '50.0%', '-28.2%']
  ];

  const onRadioBtnClick = (item, list, setList, setPoints) => {
    let updatedState = list.map((it) =>
    it.id === item.id
        ? { ...it, selected: true }
        : { ...it, selected: false }
    );
    setList(updatedState);
    setPoints(item.points);
  };

  // updating state is done asynchronously
  // this function gets triggered whenever one of the dependencies in the square brackets gets changed
  useEffect(() => {
    setDoneDisabled(questionOnePoints == null || questionTwoPoints == null || questionThreePoints == null || questionFourPoints == null || questionFivePoints == null || questionSixPoints == null || questionSevenPoints == null);

    if (questionOnePoints != null && questionTwoPoints != null) {
      setTimeHorizonScore(questionOnePoints + questionTwoPoints);
    }
    if (questionThreePoints != null && questionFourPoints != null && questionFivePoints != null && questionSixPoints != null && questionSevenPoints != null) {
      setRiskToleranceScore(questionThreePoints + questionFourPoints + questionFivePoints + questionSixPoints + questionSevenPoints);
    }
  }, [questionOnePoints, questionTwoPoints, questionThreePoints, questionFourPoints, questionFivePoints, questionSixPoints, questionSevenPoints]);

  const updateRiskToleranceDisabled = (updatedPoints, otherPoints) => {
    if (updatedPoints != null && otherPoints != null && updatedPoints + otherPoints > 2) {
      setRiskToleranceDisabled(false);
    } else {
      setRiskToleranceDisabled(true);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.questionText}>{t("Profile.Risk.Question1.q")}</Text>
      {questionOneOptionsList.map((item) => (
        <RadioButtonWithText
          onPress={() => {
            onRadioBtnClick(item, questionOneOptionsList, setQuestionOneOptionsList, setQuestionOnePoints);
            updateRiskToleranceDisabled(item.points, questionTwoPoints);
          }}
          selected={item.selected}
          key={item.id}
        >
          {t(`Profile.Risk.Question1.${item.name}`)}
        </RadioButtonWithText>
      ))}
      <Text style={styles.questionText}>{t("Profile.Risk.Question2.q")}</Text>
      {questionTwoOptionsList.map((item) => (
        <RadioButtonWithText
          onPress={() => {
            onRadioBtnClick(item, questionTwoOptionsList, setQuestionTwoOptionsList, setQuestionTwoPoints);
            updateRiskToleranceDisabled(item.points, questionOnePoints);
          }}
          selected={item.selected}
          key={item.id}
        >
          {t(`Profile.Risk.Question2.${item.name}`)}
        </RadioButtonWithText>
      ))}
      {riskToleranceDisabled && (
        <Text style={styles.noteText}>
          {t("Profile.Risk.LowScoreMSG")}
          </Text>
      )}
      {riskToleranceDisabled == false && (
        <View>
          <Text style={styles.questionText}>{t("Profile.Risk.Question3.q")}</Text>
          {questionThreeOptionsList.map((item) => (
            <RadioButtonWithText
              onPress={() => onRadioBtnClick(item, questionThreeOptionsList, setQuestionThreeOptionsList, setQuestionThreePoints)}
              selected={item.selected}
              key={item.id}
              disabled={riskToleranceDisabled == true}
            >
              {t(`Profile.Risk.Question3.${item.name}`)}
            </RadioButtonWithText>
          ))}
          <Text style={styles.questionText}>{t("Profile.Risk.Question4.q")}</Text>
          {questionFourOptionsList.map((item) => (
            <RadioButtonWithText
              onPress={() => onRadioBtnClick(item, questionFourOptionsList, setQuestionFourOptionsList, setQuestionFourPoints)}
              selected={item.selected}
              key={item.id}
              disabled={riskToleranceDisabled == true}
            >
              {t(`Profile.Risk.Question4.${item.name}`)}
            </RadioButtonWithText>
          ))}
          <Text style={styles.questionText}>{t("Profile.Risk.Question5.q")}</Text>
          {questionFiveOptionsList.map((item) => (
            <RadioButtonWithText
              onPress={() => onRadioBtnClick(item, questionFiveOptionsList, setQuestionFiveOptionsList, setQuestionFivePoints)}
              selected={item.selected}
              key={item.id}
              disabled={riskToleranceDisabled == true}
            >
              {t(`Profile.Risk.Question5.${item.name}`)}
            </RadioButtonWithText>
          ))}
          <Text style={styles.questionText}>{t("Profile.Risk.Question6.q")}</Text>
          {questionSixOptionsList.map((item) => (
            <RadioButtonWithText
              onPress={() => onRadioBtnClick(item, questionSixOptionsList, setQuestionSixOptionsList, setQuestionSixPoints)}
              selected={item.selected}
              key={item.id}
              disabled={riskToleranceDisabled == true}
            >
              {t(`Profile.Risk.Question6.${item.name}`)}
            </RadioButtonWithText>
          ))}
          <Text style={styles.questionText}>{t("Profile.Risk.Question7.q")}</Text>
          <Text style={styles.noteText}>{t("Profile.Risk.Question7.note")}</Text>
          <Table borderStyle={styles.tableBorder}>
            <Row  data={tableHead} flexArr={[1, 1.2, 1.2, 1.2]} style={styles.tableHead} textStyle={styles.tableHeadText}/>
            <Rows data={tableData} flexArr={[1, 1.2, 1.2, 1.2]} textStyle={styles.tableRowText}/>
          </Table>
        </View>
      )}
      <TouchableOpacity style={doneDisabled ? styles.doneButtonDisabled : styles.doneButtonEnabled} disabled={doneDisabled} onPress={() => {
        navigation.navigate('Risk Profiling Outcome', {
          timeHorizonScore: timeHorizonScore,
          riskToleranceScore: riskToleranceScore
        })
      }}>
        <Text style={doneDisabled ? styles.doneButtonDisabledText : styles.doneButtonEnabledText}>{t("Profile.DoneBTN")}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const getStyles =(theme)=> StyleSheet.create({
  container: {
    padding: '2%',
    paddingTop: 0
  },
  questionText: {
    fontSize: FONT_SIZE_STANDARD_SMALL,
    marginTop: '4%',
    marginBottom: '2%',
    color: theme.PRIMARY_TEXT_COLOR
  },
  noteText: {
    fontSize: FONT_SIZE_STANDARD_SMALL,
    marginBottom: '2%',
    color: theme.SECONDARY_TEXT_COLOR
  },
  tableBorder: {
    borderWidth: 0.5, 
    borderColor: theme.PRIMARY_BORDER_COLOR
  },
  tableHead: { 
  },
  tableHeadText: {
    fontSize: FONT_SIZE_STANDARD_SMALL,
    alignSelf: 'center',
    margin: '2%',
    color: theme.PRIMARY_TEXT_COLOR,
    
  },
  tableRowText: {
    fontSize: FONT_SIZE_SMALL,
    alignSelf: 'center',
    color: theme.PRIMARY_TEXT_COLOR
  },
  radioButton: {
    backgroundColor: theme.SECONDARY_BACKGROUND_COLOR
  },
  doneButtonEnabled: {
    alignSelf: 'center',
    width: '60%',
    padding: '1.5%',
    borderRadius: 10,
    marginVertical: '4%',
    backgroundColor: theme.PRIMARY_BUTTON_COLOR
  },
  doneButtonDisabled: {
    alignSelf: 'center',
    width: '60%',
    padding: '1.5%',
    backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
    borderRadius: 10,
    marginVertical: '4%',
  },
  doneButtonEnabledText: {
    textAlign: 'center',
    fontSize: FONT_SIZE_HEADING,
    color: theme.BUTTON_TEXT_COLOR
  },
  doneButtonDisabledText: {
    textAlign: 'center',
    fontSize: FONT_SIZE_HEADING,
    color: theme.BUTTON_TEXT_COLOR
  }
});