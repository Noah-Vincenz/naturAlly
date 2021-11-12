import { isConservative } from "../../scenes/profile/util/RiskProfilingCalculation";
import { isModeratelyConservative } from "../../scenes/profile/util/RiskProfilingCalculation";
import { isModerate } from "../../scenes/profile/util/RiskProfilingCalculation";
import { isModeratelyAggressive } from "../../scenes/profile/util/RiskProfilingCalculation";
import { isSrri0 } from "../../scenes/profile/util/RiskProfilingCalculation";
import { isSrri1 } from "../../scenes/profile/util/RiskProfilingCalculation";
import { isSrri2 } from "../../scenes/profile/util/RiskProfilingCalculation";
import { isSrri3 } from "../../scenes/profile/util/RiskProfilingCalculation";
import { isSrri4 } from "../../scenes/profile/util/RiskProfilingCalculation";
import { isSrri5 } from "../../scenes/profile/util/RiskProfilingCalculation";

test("test if isConservative", () => {
  expect(isConservative(83245, 9)).toBeTruthy();
  expect(isConservative(9, 12)).toBeTruthy();
  expect(isConservative(13, 11)).toBeTruthy();
  expect(isConservative(6, 15)).toBeTruthy();
  expect(isConservative(4, 18)).toBeTruthy();
  expect(isConservative(5, 19)).toBeFalsy();
});

test("test if isModeratelyConservative", () => {
  expect(isModeratelyConservative(83245, 17)).toBeTruthy();
  expect(isModeratelyConservative(13, 18)).toBeTruthy();
  expect(isModeratelyConservative(9, 20)).toBeTruthy();
  expect(isModeratelyConservative(6, 24)).toBeTruthy();
  expect(isModeratelyConservative(4, 31)).toBeTruthy();
  expect(isModeratelyConservative(5, 32)).toBeFalsy();
});

test("test if isModerate", () => {
  expect(isModerate(83245, 24)).toBeTruthy();
  expect(isModerate(13, 26)).toBeTruthy();
  expect(isModerate(9, 28)).toBeTruthy();
  expect(isModerate(6, 35)).toBeTruthy();
  expect(isModerate(4, 31321)).toBeTruthy();
  expect(isModerate(5, 324)).toBeFalsy();
});

test("test if isModeratelyAggressive", () => {
  expect(isModeratelyAggressive(83245, 31)).toBeTruthy();
  expect(isModeratelyAggressive(13, 34)).toBeTruthy();
  expect(isModeratelyAggressive(9, 37)).toBeTruthy();
  expect(isModeratelyAggressive(6, 335345)).toBeTruthy();
  expect(isModeratelyAggressive(7, 324)).toBeFalsy();
});

test("test if isSrri0", () => {
  expect(isSrri0(83245, 10)).toBeTruthy();
  expect(isSrri0(13, 11)).toBeTruthy();
  expect(isSrri0(9, 12)).toBeTruthy();
  expect(isSrri0(6, 14)).toBeTruthy();
  expect(isSrri0(4, 15)).toBeTruthy();
  expect(isSrri0(5, 16)).toBeFalsy();
});

test("test if isSrri1", () => {
  expect(isSrri1(83245, 13)).toBeTruthy();
  expect(isSrri1(13, 15)).toBeTruthy();
  expect(isSrri1(9, 17)).toBeTruthy();
  expect(isSrri1(6, 20)).toBeTruthy();
  expect(isSrri1(4, 24)).toBeTruthy();
  expect(isSrri1(5, 25)).toBeFalsy();
});

test("test if isSrri2", () => {
  expect(isSrri2(8324, 17)).toBeTruthy();
  expect(isSrri2(13, 19)).toBeTruthy();
  expect(isSrri2(9, 22)).toBeTruthy();
  expect(isSrri2(6, 25)).toBeTruthy();
  expect(isSrri2(4, 32)).toBeTruthy();
  expect(isSrri2(5, 33)).toBeFalsy();
});

test("test if isSrri3", () => {
  expect(isSrri3(8324, 23)).toBeTruthy();
  expect(isSrri3(13, 24)).toBeTruthy();
  expect(isSrri3(9, 27)).toBeTruthy();
  expect(isSrri3(6, 33)).toBeTruthy();
  expect(isSrri3(4, 32345)).toBeTruthy();
  expect(isSrri3(5, 34)).toBeFalsy();
});

test("test if isSrri4", () => {
  expect(isSrri4(8324, 27)).toBeTruthy();
  expect(isSrri4(13, 30)).toBeTruthy();
  expect(isSrri4(9, 34)).toBeTruthy();
  expect(isSrri4(6, 36)).toBeTruthy();
  expect(isSrri4(534, 45364)).toBeFalsy();
});

test("test if isSrri5", () => {
  expect(isSrri5(8324, 33)).toBeTruthy();
  expect(isSrri5(13, 35)).toBeTruthy();
  expect(isSrri5(9, 38)).toBeTruthy();
  expect(isSrri5(6, 34356)).toBeTruthy();
  expect(isSrri5(534, 45364)).toBeFalsy();
});
