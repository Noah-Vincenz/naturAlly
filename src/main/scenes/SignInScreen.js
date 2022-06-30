import React from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import {MyContext} from '../util/Context';
import {
  ORANGE_RISK_DARK,
} from '../resources/styles/colours';
import {
  FONT_SIZE_STANDARD,
  FONT_SIZE_SMALL,
} from 'resources/styles/typography';
import {useTranslation} from 'react-i18next';
import Icon from 'react-native-vector-icons/dist/FontAwesome';
import {useSelector, useDispatch} from 'react-redux';

export function SignInScreen({navigation}) {
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [passwordVisibility, setPasswordVisibility] = React.useState(true);
  const {signIn, signUp, signInGoogle} = React.useContext(MyContext);
  const theme = useSelector(state => state.ThemeReducer.theme);
  const dispatchTheme = useDispatch();

  const {t} = useTranslation();
  const styles = getStyles(theme);

  return (
    <View style={styles.container}>
      <View style={styles.logoView}>
        {theme.mode === 'Dark' ? (
          <Image
            source={require('resources/img/naturAlly-logo-dark-text.png')}
            style={styles.logoImg}
          />
        ) : (
          <Image
            source={require('resources/img/naturAlly-logo-light-text.png')}
            style={styles.logoImg}
          />
        )}
      </View>

      <View style={styles.textInputView}>
        <Icon
          name="user"
          color={theme.PRIMARY_TEXT_COLOR}
          type="font-awesome"
          size={20}
          padding={4}
        />
        <TextInput
          style={styles.textInputField}
          placeholder={t('Login.UsernamePlaceholder')}
          placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
          value={username}
          onChangeText={setUsername}
          textContentType="oneTimeCode" // to hide password suggestion in keyboard
          autoCapitalize="none"
        />
      </View>

      <View style={styles.textInputView}>
        <Icon
          name="lock"
          color={theme.PRIMARY_TEXT_COLOR}
          type="font-awesome"
          size={20}
          padding={4}
        />
        <TextInput
          style={styles.textInputField}
          placeholder={t('Login.PasswordPlaceholder')}
          placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
          value={password}
          onChangeText={setPassword}
          secureTextEntry={passwordVisibility}
          textContentType="oneTimeCode" // to hide password suggestion in keyboard
          autoCapitalize="none"
        />
        <TouchableOpacity
          onPressOut={() => {
            setPasswordVisibility(true);
          }}
          onPressIn={() => {
            setPasswordVisibility(false);
          }}>
          <Icon
            name="eye"
            color={theme.PRIMARY_TEXT_COLOR}
            type="font-awesome"
            size={20}
            padding={4}
            backgroundColor={theme.PRIMARY_BACKGROUND_COLOR}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.forgotPasswordContainer}>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('Forgot Password');
          }}>
          <Text style={styles.forgotButtonText}>
            {t('Login.ForgotPassword')}
          </Text>
        </TouchableOpacity>
      </View>
      {/*
          <TouchableOpacity style={styles.forgotButton}>
            <Text style={styles.forgotButtonText}>{t("Login.ForgotPassword")}</Text>
          </TouchableOpacity>
         */}

      <View style={styles.buttonView}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={
              username != '' && password != ''
                ? styles.signInButton
                : [styles.signInButton, styles.buttonDisabled]
            }
            disabled={username == '' || password == ''}
            onPress={() => signIn({username, password})}>
            <Text
              style={
                username != '' && password != ''
                  ? styles.signInButtonTextEnabled
                  : styles.signInButtonTextDisabled
              }>
              {t('Login.SignInBTN')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={
              username != '' && password != ''
                ? styles.signUpButton
                : [styles.signUpButton, styles.buttonDisabled]
            }
            disabled={username == '' || password == ''}
            onPress={() => signUp({username, password})}>
            <Text
              style={
                username != '' && password != ''
                  ? styles.signUpButtonTextEnabled
                  : styles.signUpButtonTextDisabled
              }>
              {t('Login.SignUpBTN')}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={{flexDirection: 'row', paddingHorizontal: 30}}>
          <View style={styles.lineView} />
          <Text style={styles.lineText}>Or</Text>
          <View style={styles.lineView} />
        </View>
        <TouchableOpacity
          style={styles.googleButton}
          onPress={() => {
            signInGoogle();
          }}>
          <Icon
            name="google"
            color="#4285F4"
            type="font-awesome"
            size={45}
            padding={4}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
    },
    logoView: {
      width: '70%',
      height: '30%',
      marginTop: '15%',
      marginBottom: '10%',
    },
    logoImg: {
      flex: 1,
      width: null,
      height: null,
      resizeMode: 'contain',
    },
    textInputView: {
      width: '85%',
      alignItems: 'center',
      flexDirection: 'row',

      justifyContent: 'flex-start',
      //marginBottom:"2%",
      borderRadius: 5,
      borderBottomWidth: 1,
      borderColor: theme.PRIMARY_BORDER_COLOR,
    },
    /*
    textInputView: {
      width: '85%',
      backgroundColor: GREY_EXTRA_DARK,
      borderRadius: 25,
      borderWidth: 1,
      borderColor: GREY_DARK,
      height: 50,
      marginBottom: '2%',
      justifyContent: 'flex-start',
      padding: '2%',
      flexDirection: 'row',
    },*/
    textInputField: {
      width: '85%',
      marginTop: '1%',
      height: 50,

      justifyContent: 'flex-start',
      color: theme.PRIMARY_TEXT_COLOR,
      flexDirection: 'row',
    },
    textInput: {
      width: '100%',
      fontSize: FONT_SIZE_STANDARD,
      textAlign: 'center',
    },
    textInputPassword: {
      fontSize: FONT_SIZE_STANDARD,
      flex: 2.6,
    },

    forgotButtonText: {
      fontSize: FONT_SIZE_SMALL,
      color: ORANGE_RISK_DARK,
      backgroundColor: theme.PRIMARY_BACKGROUND_COLOR,
    },
    signInButtonTextEnabled: {
      paddingHorizontal: '10%',
      //fontWeight: FONT_WEIGHT_BOLD,
      fontSize: FONT_SIZE_STANDARD,
      textAlign: 'center',
      color: theme.BUTTON_TEXT_COLOR,
    },
    signInButtonTextDisabled: {
      paddingHorizontal: '10%',
      //fontWeight: FONT_WEIGHT_BOLD,
      fontSize: FONT_SIZE_STANDARD,
      textAlign: 'center',
      color: theme.BUTTON_TEXT_COLOR,
    },
    signUpButtonTextEnabled: {
      paddingHorizontal: '10%',
      //textAlign: 'center',
      fontSize: FONT_SIZE_STANDARD,
      color: theme.BUTTON_TEXT_COLOR,
    },
    signUpButtonTextDisabled: {
      paddingHorizontal: '10%',
      //textAlign: 'center',
      fontSize: FONT_SIZE_STANDARD,
      color: theme.BUTTON_TEXT_COLOR,
    },
    signInButton: {
      marginTop: '2%',
      marginBottom: '2%',
      textAlign: 'center',
      padding: '2%',
      width: '50%',
      borderRadius: 30,
      backgroundColor: theme.PRIMARY_BUTTON_COLOR,
    },
    signUpButton: {
      textAlign: 'center',
      marginBottom: '2%',
      padding: '2%',
      width: '50%',
      borderRadius: 30,
      backgroundColor: theme.PRIMARY_BUTTON_COLOR,
    },
    buttonDisabled: {
      backgroundColor: theme.SECONDARY_BUTTON_COLOR,
    },
    googleButton: {
      backgroundColor: theme.PRIMARY_BACKGROUND_COLOR,
      borderRadius: 10,
      marginTop: '2%',
    },
    buttonView: {
      alignItems: 'center',
      flex: 1,
      justifyContent: 'space-evenly',
      marginBottom: '2%',
    },
    lineView: {
      backgroundColor: theme.PRIMARY_BORDER_COLOR,
      height: 1,
      flex: 1,
      alignSelf: 'center',
    },
    lineText: {
      alignSelf: 'center',
      paddingHorizontal: 5,
      fontSize: FONT_SIZE_SMALL,
      color: theme.TERTIARY_TEXT_COLOR,
    },
    buttonContainer: {
      alignItems: 'center',
    },
    forgotPasswordContainer: {
      width: '85%',
      alignItems: 'flex-end',
      marginBottom: '10%',
    },
  });
