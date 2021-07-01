import React, { useState, useEffect, useCallback, useReducer } from 'react';
import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR } from 'resources/styles/typography';
import { WHITE, SECONDARY, GREEN_TARGETS } from 'resources/styles/colours'
import { GREY_LIGHT, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import { getAsyncStorage } from 'src/util/StorageHelper';
import { getBankAccesses, getPortfolioPositions } from '../../util/BanksApiUtils';
import { FONT_SIZE_SMALL, FONT_SIZE_STANDARD_SMALL } from '../../resources/styles/typography';
import { DARK_BACKGROUND, GREEN_DARK, GREY_DARK, GREY_EXTRA_DARK, WHITE_DARK } from '../../resources/styles/colours';
import { RadioButtonWithText, TableRadioButton } from '../../model/RadioButtons';
import { Table, Row, Rows } from 'react-native-table-component';
import { questionFiveOptions, questionFourOptions, questionOneOptions, questionSevenOptions, questionSixOptions, questionThreeOptions, questionTwoOptions } from './util/RiskProfilingQuestionsData';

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
  const tableHead = ['Selection', 'Average Annual Return', 'Best-case', 'Worst-case'];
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
    console.log('done disabled?');
    console.log(questionOnePoints == null || questionTwoPoints == null || questionThreePoints == null || questionFourPoints == null || questionFivePoints == null || questionSixPoints == null || questionSevenPoints == null);
    setDoneDisabled(questionOnePoints == null || questionTwoPoints == null || questionThreePoints == null || questionFourPoints == null || questionFivePoints == null || questionSixPoints == null || questionSevenPoints == null);

    console.log('HARD SETTING... ');
    if (questionOnePoints != null && questionTwoPoints != null) {
      console.log('HARD SETTING timeHorizonScore to');
      console.log(questionOnePoints + questionTwoPoints); 
      setTimeHorizonScore(questionOnePoints + questionTwoPoints);
      // dispatch({ type: 'SET_TIME_HORIZON', timeHorizonScore: questionOnePoints + questionTwoPoints });
    }
    if (questionThreePoints != null && questionFourPoints != null && questionFivePoints != null && questionSixPoints != null && questionSevenPoints != null) {
      console.log('HARD SETTING riskToleranceScore to');
      console.log(questionThreePoints + questionFourPoints + questionFivePoints + questionSixPoints + questionSevenPoints); 
      setRiskToleranceScore(questionThreePoints + questionFourPoints + questionFivePoints + questionSixPoints + questionSevenPoints);
      // dispatch({ type: 'SET_RISK_TOLERANCE', riskToleranceScore: questionThreePoints + questionFourPoints + questionFivePoints + questionSixPoints + questionSevenPoints });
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
      <Text style={styles.questionText}>1. I plan to begin withdrawing money from my investments in:</Text>
      {questionOneOptionsList.map((item) => (
        <RadioButtonWithText
          onPress={() => {
            onRadioBtnClick(item, questionOneOptionsList, setQuestionOneOptionsList, setQuestionOnePoints);
            updateRiskToleranceDisabled(item.points, questionTwoPoints);
          }}
          selected={item.selected}
          key={item.id}
        >
          {item.name}
        </RadioButtonWithText>
      ))}
      <Text style={styles.questionText}>2. Once I begin withdrawing funds from my investments, I plan to spend all of the funds in:</Text>
      {questionTwoOptionsList.map((item) => (
        <RadioButtonWithText
          onPress={() => {
            // onRadioBtnClick(item, questionTwoOptionsList, setQuestionTwoOptionsList, setQuestionTwoPoints);
            let updatedState = questionTwoOptionsList.map((it) =>
            it.id === item.id
                ? { ...it, selected: true }
                : { ...it, selected: false }
            );
            setQuestionTwoOptionsList(updatedState);
            setQuestionTwoPoints(item.points);
            updateRiskToleranceDisabled(item.points, questionOnePoints);
            console.log(`+questionOnePoints ${questionOnePoints}`);
            console.log(`+questionTwoPoints ${questionTwoPoints}`);
          }}
          selected={item.selected}
          key={item.id}
        >
          {item.name}
        </RadioButtonWithText>
      ))}
      {riskToleranceDisabled && (
        <Text style={styles.noteText}>
          A score of less than 3 indicates a very short investment time horizon. 
          For such a short time horizon, a relatively low-risk portfolio of 40% short-term 
          (average maturity of five years or less) bonds or bond funds and 60% cash investments is suggested, 
          as stock investments may be significantly more volatile in the short term.
        </Text>
      )}
      {riskToleranceDisabled == false && (
        <View>
          <Text style={styles.questionText}>3. I would describe my knowledge of investments as:</Text>
          {questionThreeOptionsList.map((item) => (
            <RadioButtonWithText
              onPress={() => onRadioBtnClick(item, questionThreeOptionsList, setQuestionThreeOptionsList, setQuestionThreePoints)}
              selected={item.selected}
              key={item.id}
              disabled={riskToleranceDisabled == true}
            >
              {item.name}
            </RadioButtonWithText>
          ))}
          <Text style={styles.questionText}>4. When I invest my money, I am:</Text>
          {questionFourOptionsList.map((item) => (
            <RadioButtonWithText
              onPress={() => onRadioBtnClick(item, questionFourOptionsList, setQuestionFourOptionsList, setQuestionFourPoints)}
              selected={item.selected}
              key={item.id}
              disabled={riskToleranceDisabled == true}
            >
              {item.name}
            </RadioButtonWithText>
          ))}
          <Text style={styles.questionText}>5. Select the investments you currently own:</Text>
          {questionFiveOptionsList.map((item) => (
            <RadioButtonWithText
              onPress={() => onRadioBtnClick(item, questionFiveOptionsList, setQuestionFiveOptionsList, setQuestionFivePoints)}
              selected={item.selected}
              key={item.id}
              disabled={riskToleranceDisabled == true}
            >
              {item.name}
            </RadioButtonWithText>
          ))}
          <Text style={styles.questionText}>6. Consider this scenario: Imagine that in the past three months, the overall
stock market lost 25% of its value. An individual stock investment you own also lost 25% of its value. What would you do?</Text>
          {questionSixOptionsList.map((item) => (
            <RadioButtonWithText
              onPress={() => onRadioBtnClick(item, questionSixOptionsList, setQuestionSixOptionsList, setQuestionSixPoints)}
              selected={item.selected}
              key={item.id}
              disabled={riskToleranceDisabled == true}
            >
              {item.name}
            </RadioButtonWithText>
          ))}
          <Text style={styles.questionText}>7. Review the chart below. We’ve outlined the most likely best-case and worst-case annual returns of five hypothetical investment plans. Which range of possible outcomes is most acceptable to you?</Text>
          <Text style={styles.noteText}>The figures are hypothetical and do not represent the performance of any particular investment.</Text>
          <Table borderStyle={styles.tableBorder}>
            <Row data={tableHead} flexArr={[1, 1.2, 1.2, 1.2]} style={styles.tableHead} textStyle={styles.tableHeadText}/>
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
        <Text style={doneDisabled ? styles.doneButtonDisabledText : styles.doneButtonEnabledText}>Done</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: '2%',
    paddingTop: 0
  },
  questionText: {
    fontSize: FONT_SIZE_STANDARD_SMALL,
    marginTop: '4%',
    marginBottom: '2%'
  },
  noteText: {
    fontSize: FONT_SIZE_STANDARD_SMALL,
    marginBottom: '2%',
    color: GREY_DARK
  },
  tableBorder: {
    borderWidth: 0.5, 
    borderColor: GREY_DARK
  },
  tableHead: { 
  },
  tableHeadText: {
    fontSize: FONT_SIZE_STANDARD_SMALL,
    alignSelf: 'center',
    margin: '2%'
  },
  tableRowText: {
    fontSize: FONT_SIZE_SMALL,
    alignSelf: 'center'
  },
  radioButton: {
    backgroundColor: GREY_EXTRA_DARK
  },
  doneButtonEnabled: {
    alignSelf: 'center',
    width: '60%',
    padding: '1.5%',
    borderRadius: 10,
    marginVertical: '4%'
  },
  doneButtonDisabled: {
    alignSelf: 'center',
    width: '60%',
    padding: '1.5%',
    backgroundColor: GREY_EXTRA_DARK,
    borderRadius: 10,
    marginVertical: '4%',
  },
  doneButtonEnabledText: {
    textAlign: 'center',
    fontSize: FONT_SIZE_HEADING,
    color: DARK_BACKGROUND
  },
  doneButtonDisabledText: {
    textAlign: 'center',
    fontSize: FONT_SIZE_HEADING
  }
});