import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { StyleSheet,Text } from "react-native";
import { useTranslation } from "react-i18next";



export const PreferenceSecurity = () => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();


  return (
  <Text>
      Security Screen
  </Text>
  );
};

const getStyles = (theme) =>
  StyleSheet.create({
    
  });
