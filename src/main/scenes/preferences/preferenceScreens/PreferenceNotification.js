import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { StyleSheet,Text } from "react-native";
import { useTranslation } from "react-i18next";



export const PreferenceNotification = ({route}) => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();


  return (
      <Text>
          {route.name}
      </Text> 
  );
};

const getStyles = (theme) =>
  StyleSheet.create({
    
  });
