import React, { useState, useReducer} from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, Image } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR, FONT_SIZE_STANDARD } from 'resources/styles/typography';
import { GREEN_TARGETS, GREY_LIGHT, BLACK, WHITE, GREY_DARK, GREY_MEDIUM, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import { GREEN_DARK, GREY_EXTRA_DARK, WHITE_DARK } from '../../resources/styles/colours';
import { FONT_SIZE_STANDARD_LARGE } from '../../resources/styles/typography';
import { useTranslation } from "react-i18next";
import { reducer,initialState } from '../../util/reducer/ThemeReducer';
import { useSelector,useDispatch } from 'react-redux';
import { switchTheme } from '../../util/theme/ThemeAction';
import { LightTheme,DarkTheme } from '../../util/theme/Themes';

export function HomeScreen({ navigation }) {
  const [message, setMessage] = useState('');
  const { t } = useTranslation();
  const [state, dispatch] = useReducer(reducer, initialState);
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const dispatchTheme = useDispatch()

  const styles = getStyles(theme)

  return (
    <View style={styles.parentContainer}>
      <View style={styles.mainContainer}>
        <View style={styles.postContainer}> 
          <TextInput style={styles.textInput}
            placeholder={t("Home.post")}
            placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
            value={message}
            onChangeText={setMessage}
          />
          <TouchableOpacity style={styles.shareButton} onPress={()=>{dispatchTheme(theme.mode == "dark" ?switchTheme(LightTheme):switchTheme(DarkTheme)),console.log(theme)}}>
            <Text style={styles.buttonText}>{t("Home.postBTN")}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const getStyles = (theme)=> StyleSheet.create({
  parentContainer:{
    flex: 1,
    backgroundColor:theme.PRIMARY_BACKGROUND_COLOR
  },
  mainContainer:{
    flex: 1,
    alignItems: 'center',
  },
  postContainer:{
    borderRadius: 5,
    width: '95%',
    backgroundColor:theme.SECONDARY_BACKGROUND_COLOR,
    height: '25%',
    marginVertical: '2%',
    alignItems: 'center',
    padding: '1%',
  },
  textInput: {
    width: '100%',
    backgroundColor:theme.SECONDARY_BACKGROUND_COLOR
  },
  shareButton: {
    backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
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
    borderColor: theme.PRIMARY_BORDER_COLOR,
    borderWidth: 0.5
  },
  buttonText: {
    textAlign: 'center',
    color: theme.PRIMARY_TEXT_COLOR
  },
});