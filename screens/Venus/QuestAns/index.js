import React, { useState } from "react";
import { Text, View } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { styles } from "./style";
import Header from "../../../components/Header";
import CheckedTask from "../../../components/CheckedTask";
import Button from "../../../components/Button";
import { RadioButton } from "react-native-paper";
import CheckboxLargeCard from "../../../components/CheckboxCard/CheckboxLargeCard";
const iconYellowChecked = require("../../../assets/images/checked_yellow.png");
const blackIconUnchecked = require("../../../assets/images/black_unchecked.png");
const blackIconChecked = require("../../../assets/images/black_checked.png");
import { FONT_SIZE_SMALL } from "../../../resources/styles/typography";
import {
  BLACK,
  GREY_EXTRA_DARK_1,
  WHITE_DARK,
  YELLOW,
  GREY_DARK,
} from "../../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../../resources/styles/fontFamily";

function QuestAns({ navigation, route }) {
  const [checked, setChecked] = useState(false);
  const [count, setCount] = useState(0);

  const [LineOne, setLineOne] = useState(GREY_DARK); //grey
  const [LineTwo, setLineTwo] = useState(GREY_DARK);
  const [LineThree, setLineThree] = useState(GREY_DARK);
  const [icon1, setIcon1] = useState(iconYellowChecked);
  const [icon2, setIcon2] = useState(blackIconUnchecked);
  const [icon3, setIcon3] = useState(blackIconUnchecked);

  const questions = [
    {
      quest: "I live in a",
      answers: [
        { value: "1" },
        { value: "2" },
        { value: "3" },
        { value: "4" },
        { value: "5 person household" },
        { value: "Household with more than 5 persons" },
      ],
    },
    {
      quest: "Income is contributed by",
      answers: [{ value: "1" }, { value: "2" }, { value: "3 persons" }],
    },
    {
      quest: "The main earner is",
      answers: [
        { value: "In training" },
        { value: "Not employed" },
        { value: "Self-employed" },
        { value: "Employed" },
        { value: "Civil servant" },
        { value: "Pensioner" },
        { value: "Private individual" },
      ],
    },
    {
      quest: "Our net income is",
      answers: [
        { value: "500-1000" },
        { value: "1000-1500" },
        { value: "1500-2000" },
        { value: "2000-3000" },
        { value: "3000-4000" },
        { value: "4000-5000" },
        { value: "more than 5000" },
      ],
    },
    {
      quest: "Our regular financial obligations are",
      answers: [
        { value: "500-1000" },
        { value: "1000-1500" },
        { value: "1500-2000" },
        { value: "2000-3000" },
        { value: "3000-4000" },
        { value: "4000-5000" },
        { value: "more than 5000" },
      ],
    },
    {
      quest:
        "After deducting regular financial obligations, more is left over in the month than",
      answers: [
        { value: "500-1000" },
        { value: "1000-1500" },
        { value: "1500-2000" },
        { value: "2000-3000" },
        { value: "3000-4000" },
        { value: "4000-5000" },
        { value: "more than 5000" },
      ],
    },
  ];

  const questions1 = [
    {
      quest: "I have liquid ø balances in accounts and deposits:",
      answers: [
        { value: "Less than 25000" },
        { value: "25-50000" },
        { value: "50-100000" },
        { value: "100-200000" },
        { value: "200-300000" },
        { value: "300-500000" },
        { value: "More than 500000" },
      ],
    },
    {
      quest: "I have ø tied assets in real estate, investments etc.:",
      answers: [
        { value: "Less than 25000" },
        { value: "25-50000" },
        { value: "50-100000" },
        { value: "100-200000" },
        { value: "200-300000" },
        { value: "300-500000" },
        { value: "More than 500000" },
      ],
    },
    {
      quest:
        "My liabilities such as instalment loans, mortgages, etc., total ø to:",
      answers: [
        { value: "Less than 25000" },
        { value: "25-50000" },
        { value: "50-100000" },
        { value: "100-200000" },
        { value: "200-300000" },
        { value: "300-500000" },
        { value: "More than 500000" },
      ],
    },
  ];

  const questions2 = [
    {
      quest: "The risk of losing part of my assets weighs heavily on me",
      answers: [
        { value: "do not agree at all" },
        { value: "rather disagree" },
        { value: "rather agree" },
        { value: "agree completely" },
      ],
    },
    {
      quest: "The security of an investment is most important to me",
      answers: [
        { value: "do not agree at all" },
        { value: "rather disagree" },
        { value: "rather agree" },
        { value: "agree completely" },
      ],
    },
    {
      quest: "I am reluctant to take risks in money matters",
      answers: [
        { value: "do not agree at all" },
        { value: "rather disagree" },
        { value: "rather agree" },
        { value: "agree completely" },
      ],
    },
    {
      quest: "Even small losses make me nervous",
      answers: [
        { value: "do not agree at all" },
        { value: "rather disagree" },
        { value: "rather agree" },
        { value: "agree completely" },
      ],
    },
    {
      quest:
        "I would like to achieve higher returns and am prepared to accept risks",
      answers: [
        { value: "do not agree at all" },
        { value: "rather disagree" },
        { value: "rather agree" },
        { value: "agree completely" },
      ],
    },
  ];

  const handlePressNext = () => {
    setCount(count + 1);
  };

  const handlePressBack = () => {
    setCount(count - 1);
  };

  return (
    <View style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <Header 
          textData="Risk" 
          showBackIcon={true} 
          backPress={()=>navigation.goBack()}
        />
      </View>
      <View style={styles.headingTextContainer}>
        <Text style={styles.textOne}>Complete your Risk profile</Text>
        <Text style={styles.textTwo}>Education, Knowledge & Experience</Text>
      </View>
      <View style={styles.checkboxContainer}>
        <CheckedTask
          LineOne={LineOne}
          LineTwo={LineTwo}
          LineThree={LineThree}
          iconOne={icon1}
          iconTwo={icon2}
          iconThree={icon3}
        />
      </View>

      {route.params.questData === 1 ? (
        <>
          <View style={styles.headingTextContainerTwo}>
            <Text style={styles.headingText}>
              1. Risk-bearing capacity Income
            </Text>
          </View>
          <View style={styles.cardCheckboxContainer}>
            {questions.map((item, index) => (
              <>
                {count === index ? (
                  <CheckboxLargeCard
                    radioProps={item}
                    onSelect={(val) => setChecked(val)}
                  />
                ) : null}
              </>
            ))}
          </View>
        </>
      ) : null}

      {route.params.questData === 2 ? (
        <>
          <View style={styles.headingTextContainerTwo}>
            <Text style={styles.headingText}>
              2. Risk-bearing capacity Assets
            </Text>
          </View>
          <View style={styles.cardCheckboxContainer}>
            {questions1.map((item, index) => (
              <>
                {count === index ? (
                  <CheckboxLargeCard
                    radioProps={item}
                    onSelect={(val) => setChecked(val)}
                  />
                ) : null}
              </>
            ))}
          </View>
        </>
      ) : null}

      {route.params.questData === 3 ? (
        <>
          <View style={styles.headingTextContainerTwo}>
            <Text style={styles.headingText}>
              3. Risk appetite
            </Text>
          </View>
          <View style={styles.cardCheckboxContainer}>
            {questions2.map((item, index) => (
              <>
                {count === index ? (
                  <CheckboxLargeCard
                    radioProps={item}
                    onSelect={(val) => setChecked(val)}
                  />
                ) : null}
              </>
            ))}
          </View>
        </>
      ) : null}

      <View
        style={[
          styles.buttonContainer,
          !count == 0 ? { justifyContent: "space-between" } : null,
        ]}
      >
        {!count == 0 ? (
          <View style={styles.buttonInnerContainer}>
            <Button
              backgroundColor={GREY_EXTRA_DARK_1}
              btnTitle="BACK"
              navigation={navigation}
              onPressData={handlePressBack}
              btnTextColor={WHITE_DARK}
              fontSize={FONT_SIZE_SMALL}
              fontFamily={FONT_FAMILY_NETTO_PRO}
            />
          </View>
        ) : null}
        <View style={styles.buttonInnerContainer}>
          <Button
            backgroundColor={YELLOW}
            btnTitle="NEXT"
            navigation={navigation}
            onPressData={handlePressNext}
            btnTextColor={BLACK}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
          />
        </View>
      </View>
    </View>
  );
}

export default QuestAns;
