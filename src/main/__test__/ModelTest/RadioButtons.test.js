import React from "react";
import { useState } from "react";
import { render, fireEvent, renderHook } from "@testing-library/react-native";
import {
  RadioButtonWithText,
  TableRadioButton,
} from "../../model/RadioButtons";
import {
  questionOneOptions,
  questionFourOptions,
} from "../../scenes/profile/util/EsgProfilingQuestionsData";
import { exportAllDeclaration } from "@babel/types";

const onMultiSelectionRadioBtnClick =
  require("../../scenes/profile/EsgProfilingSreen").__get__(
    "onMultiSelectionRadioBtnClick"
  );
const onSingleSelectionRadioBtnClick =
  require("../../scenes/profile/EsgProfilingSreen").__get__(
    "onSingleSelectionRadioBtnClick"
  );

test("test Radio Button", () => {
  const onPressMock = jest.fn();

  const { getByText, getByTestId } = render(
    <RadioButtonWithText
      onPress={onPressMock}
      children={"Button Children"}
      selected={false}
    />
  );

  fireEvent.press(getByText("Button Children"));
  expect(onPressMock).toHaveBeenCalled();
  expect(onPressMock.mock.calls.length).toBe(1);
  fireEvent.press(getByTestId("RadioButtonCircel"));
  expect(onPressMock).toHaveBeenCalled();
  expect(onPressMock.mock.calls.length).toBe(2);
});
test("test Table Radio Button", () => {
  const onPressMock = jest.fn();

  const { getByTestId } = render(
    <TableRadioButton
      onPress={onPressMock}
      children={"Button Children"}
      selected={false}
    />
  );

  fireEvent.press(getByTestId("TableRadioButton"));
  expect(onPressMock).toHaveBeenCalled();
  expect(onPressMock.mock.calls.length).toBe(1);
  expect(onPressMock.mock.calls.length).not.toBe(2);
});

test("test if onMultiSelectionRadioBtnClick works properly", async () => {
  //SetPoints Mocks the the Funktionality of the useState Hooks
  const setPoints = jest.fn((points) => (currentPoints = points));
  var currentPoints = 2;
  const maxPoints = 5;

  await onMultiSelectionRadioBtnClick(
    questionOneOptions[0],
    setPoints,
    currentPoints,
    maxPoints
  );
  expect(setPoints).toHaveBeenCalled();
  expect(setPoints.mock.calls.length).toBe(1);
  expect(currentPoints).toBe(3);
  expect(questionOneOptions[0].selected).toBe(true);

  await onMultiSelectionRadioBtnClick(
    questionOneOptions[0],
    setPoints,
    currentPoints,
    maxPoints
  );
  expect(setPoints).toHaveBeenCalled();
  expect(setPoints.mock.calls.length).toBe(2);
  expect(currentPoints).toBe(2);
  expect(questionOneOptions[0].selected).toBe(false);

  await onMultiSelectionRadioBtnClick(
    questionOneOptions[1],
    setPoints,
    currentPoints,
    maxPoints
  );
  expect(setPoints).toHaveBeenCalled();
  expect(setPoints.mock.calls.length).toBe(3);
  expect(currentPoints).toBe(3);
  expect(questionOneOptions[1].selected).toBe(true);

  await onMultiSelectionRadioBtnClick(
    questionOneOptions[2],
    setPoints,
    currentPoints,
    maxPoints
  );

  expect(setPoints).toHaveBeenCalled();
  expect(setPoints.mock.calls.length).toBe(4);
  expect(currentPoints).toBe(4);
  expect(questionOneOptions[1].selected).toBe(true);
  expect(questionOneOptions[2].selected).toBe(true);

  await onMultiSelectionRadioBtnClick(
    questionOneOptions[3],
    setPoints,
    currentPoints,
    maxPoints
  );

  expect(setPoints).toHaveBeenCalled();
  expect(setPoints.mock.calls.length).toBe(5);
  expect(currentPoints).toBe(5);
  expect(questionOneOptions[3].selected).toBe(true);
  expect(questionOneOptions[2].selected).toBe(true);
  expect(questionOneOptions[1].selected).toBe(true);

  await onMultiSelectionRadioBtnClick(
    questionOneOptions[4],
    setPoints,
    currentPoints,
    maxPoints
  );

  expect(setPoints).toHaveBeenCalled();
  expect(setPoints.mock.calls.length).toBe(5);
  expect(currentPoints).toBe(5);
  expect(questionOneOptions[4].selected).toBe(false);
});

test("test if onSingleSelectionRadioBtnClick works propaly", async () => {
  //SetPoints and setList Mocks the the Funktionality of the useState Hooks
  var questionFour = questionFourOptions;
  const setPoints = jest.fn((points) => (currentPoints = points));
  const setList = jest.fn((list) => (questionFour = list));
  var currentPoints = 0;

  await onSingleSelectionRadioBtnClick(
    questionFour[0],
    questionFour,
    setList,
    setPoints
  );
  expect(setPoints).toHaveBeenCalled();
  expect(setPoints.mock.calls.length).toBe(1);
  expect(questionFour[0].selected).toBe(true);

  await onSingleSelectionRadioBtnClick(
    questionFour[1],
    questionFour,
    setList,
    setPoints
  );
  expect(setPoints).toHaveBeenCalled();
  expect(setPoints.mock.calls.length).toBe(2);
  expect(questionFour[0].selected).toBe(false);
  expect(questionFour[1].selected).toBe(true);

  await onSingleSelectionRadioBtnClick(
    questionFour[1],
    questionFour,
    setList,
    setPoints
  );
  expect(setPoints).toHaveBeenCalled();
  expect(setPoints.mock.calls.length).toBe(3);
  expect(questionFour[1].selected).toBe(true);
  expect(questionFour[0].selected).toBe(false);
  expect(questionFour[2].selected).toBe(false);
  expect(questionFour[3].selected).toBe(false);
});
