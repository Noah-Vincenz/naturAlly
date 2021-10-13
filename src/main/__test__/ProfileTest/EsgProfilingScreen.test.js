import React from "react";
import { render } from "@testing-library/react-native";
import { EsgProfilingScreen } from "../../scenes/profile/EsgProfilingSreen";
import {
  weightingsDictTest,
  questionFourOptionsTest,
  questionOneOptionsTest,
  questionThreeOptionsTest,
  questionTwoOptionsTest,
} from "../ProfileTest/TestData/EsgDummyData";
const calculatePortfolio =
  require("../../scenes/profile/EsgProfilingSreen").__get__(
    "calculatePortfolio"
  );
// Sometimes it dosnt Sum to 100% in the Outcome Screen
test("Calculates the right Esg Percentages", () => {
  expect(
    calculatePortfolio(32, questionOneOptionsTest, questionThreeOptionsTest)
  ).toStrictEqual([
    {
      amount: 13.109202048570959,
      name: "Wohlstand & Gesundheit",
    },
    {
      amount: 3.39776419406355,
      name: "Leadership & Sustainability",
    },
    {
      amount: 15.295445784459497,
      name: "Wasser & Meer",
    },
    {
      amount: 22.947298860069388,
      name: "Umwelt & Planet",
    },
    {
      amount: 15.298199240046259,
      name: "Ernährung & Landwirtschaft",
    },
    {
      amount: 1.9108981772124014,
      name: "Verantwortungsbewusstsein",
    },
    {
      amount: 20.392092075554825,
      name: "Rohstoffe & Resourcen",
    },
    {
      amount: 7.649099620023129,
      name: "Energie & Wende",
    },
  ]);
});
