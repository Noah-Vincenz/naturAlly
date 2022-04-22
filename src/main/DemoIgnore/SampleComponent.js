import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";

/**
 * This Component is just a Demo Component that can be used to create new components easier 
  */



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
