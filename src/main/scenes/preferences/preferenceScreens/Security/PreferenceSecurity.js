import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { StyleSheet, Text,View,FlatList } from "react-native";
import { useTranslation } from "react-i18next";
import { PreferenceItem } from "../../PreferenceComponents";

const DATA = [
  {
    key: "1",
    title: "Password",
    icon: "key",
    screen: "PreferenceSecurityPassword",
    translation:"Password"
  }
]

export const PreferenceSecurity = ({navigation}) => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <View style={styles.loginSView}>
        <Text style={styles.loginSText}>
          Login Security
        </Text>
      </View>
      <View>
          <FlatList
            data={DATA}
            renderItem={({ item }) => (
              <PreferenceItem
                item={item}
                onPress={() => navigation.push(item.screen)}
              />
            )}
          />
        </View>
    </View>
  );
};

const getStyles = (theme) => StyleSheet.create({
  container: {
    paddingHorizontal: "5%",
  },
  icon: {
    marginRight: "5%",
  },
  loginSView:{
    
    paddingBottom: "2%"
  },
  loginSText:{
    

  }
});
