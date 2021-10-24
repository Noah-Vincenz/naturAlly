import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, Image } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR, FONT_SIZE_STANDARD } from 'resources/styles/typography';
import { GREEN_TARGETS, GREY_LIGHT, BLACK, WHITE, GREY_DARK, GREY_MEDIUM, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import { GREEN_DARK, GREY_EXTRA_DARK, WHITE_DARK } from '../../resources/styles/colours';
import { FONT_SIZE_STANDARD_LARGE } from '../../resources/styles/typography';
import { useTranslation } from "react-i18next";

export function HomeScreen({ navigation }) {
  const [message, setMessage] = useState('');
  const { t } = useTranslation();

  return (
    <View style={styles.parentContainer}>
      <View style={styles.mainContainer}>
        <View style={styles.postContainer}> 
          <TextInput style={styles.textInput}
            placeholder={t("Home.post")}
            placeholderTextColor={GREY_DARK}
            value={message}
            onChangeText={setMessage}
          />
          <TouchableOpacity style={styles.shareButton}>
            <Text style={styles.buttonText}>{t("Home.postBTN")}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  parentContainer:{
    flex: 1,
  },
  mainContainer:{
    flex: 1,
    alignItems: 'center',
  },
  postContainer:{
    borderRadius: 5,
    width: '95%',
    backgroundColor: GREY_EXTRA_DARK,
    height: '25%',
    marginVertical: '2%',
    alignItems: 'center',
    padding: '1%',
  },
  textInput: {
    width: '100%',
  },
  shareButton: {
    backgroundColor: GREY_EXTRA_DARK,
    borderRadius: 5,
    width: '100%',
    marginVertical: '1%',
    position:'absolute',
    bottom: 0,
    paddingHorizontal: '10%',
    paddingVertical: '2%',
    flex: 1,
    resizeMode: 'contain',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: GREY_DARK,
    borderWidth: 0.5
  },
  buttonText: {
    textAlign: 'center',
  },
});