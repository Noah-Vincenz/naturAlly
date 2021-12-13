import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { StyleSheet,Text } from "react-native";
import { useTranslation } from "react-i18next";



export const PreferenceSecurityPassword = () => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();


  return (
  <Text>
      Security Screen Password
  </Text>
  );
};

const getStyles = (theme) =>
  StyleSheet.create({
    
  });
