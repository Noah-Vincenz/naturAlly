import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";



export const Name = () => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();


  return (
  <Text>
      This is a Demo Component
  </Text>
  );
};

const getStyles = (theme) =>
  StyleSheet.create({
    
  });
