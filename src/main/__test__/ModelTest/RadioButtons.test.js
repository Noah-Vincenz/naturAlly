import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import {
  RadioButtonWithText,
  TableRadioButton,
} from "../../model/RadioButtons";
import { exportAllDeclaration } from "@babel/types";

test("test Radio Button", () => {
  const onPressMock = jest.fn();

  const { getByText, getByTestId } = render(
    <RadioButtonWithText
      onPress={onPressMock}
      children={"Button Testing"}
      selected={false}
    />
  );

  fireEvent.press(getByText("Button Testing"));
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
      children={"Button Testing"}
      selected={false}
    />
  );

  fireEvent.press(getByTestId("TableRadioButton"));
  expect(onPressMock).toHaveBeenCalled();
  expect(onPressMock.mock.calls.length).toBe(1);
  expect(onPressMock.mock.calls.length).not.toBe(2);
});
