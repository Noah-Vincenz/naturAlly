import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { StyleSheet, Text } from "react-native";
import { useTranslation } from "react-i18next";

/*
Preference scenes are not final -> mostly just demo -> Perference strukture will be planed out later
*/
export const PreferenceSecurityPasswordTest = () => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();

  return <Text>Security Screen Password</Text>;
};

const getStyles = (theme) => StyleSheet.create({});
