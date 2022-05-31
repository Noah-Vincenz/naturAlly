import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {useSelector} from 'react-redux';

export function HomeScreen({navigation}) {
  const [message, setMessage] = useState('');
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);

  return (
    <View style={styles.parentContainer}>
      <View style={styles.mainContainer}>
        <View style={styles.postContainer}>
          <TextInput
            style={styles.textInput}
            placeholder={t('Home.post')}
            placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
            value={message}
            onChangeText={setMessage}
          />
          <TouchableOpacity style={styles.shareButton}>
            <Text style={styles.buttonText}>{t('Home.postBTN')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    parentContainer: {
      flex: 1,
      backgroundColor: theme.PRIMARY_BACKGROUND_COLOR,
    },
    mainContainer: {
      flex: 1,
      alignItems: 'center',
    },
    postContainer: {
      borderRadius: 5,
      width: '95%',
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
      height: '25%',
      marginVertical: '2%',
      alignItems: 'center',
      padding: '1%',
    },
    textInput: {
      width: '100%',
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
    },
    shareButton: {
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
      borderRadius: 5,
      width: '100%',
      marginVertical: '1%',
      position: 'absolute',
      bottom: 0,
      paddingHorizontal: '10%',
      paddingVertical: '2%',
      flex: 1,
      resizeMode: 'contain',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderWidth: 0.5,
    },
    buttonText: {
      textAlign: 'center',
      color: theme.PRIMARY_TEXT_COLOR,
    },
  });
