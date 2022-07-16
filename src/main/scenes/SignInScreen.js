import React, {useEffect} from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Modal,
  StatusBar,
  Keyboard,
} from 'react-native';
import {FONT_WEIGHT_BOLD, FONT_SIZE_HEADING} from 'resources/styles/typography';
import {WHITE, SECONDARY} from 'resources/styles/colours';
import {MyContext} from '../util/Context';
import {
  BLACK,
  DARK_BACKGROUND_1,
  GREY_EXTRA_DARK,
  DARK_BACKGROUND_2,
  DARK_BACKGROUND_3,
  GREY_DARK,
  GREY_LIGHT,
  GREY_MEDIUM,
  BLUE_MEDIUM,
  BLUE_DARK,
  GREEN_FOREST,
  GREY_EXTRA_LIGHT,
  WHITE_DARK,
  GREEN_HOME_DARK,
  DARK_BACKGROUND,
  ORANGE_RISK,
  ORANGE_RISK_DARK,
  GREEN_TARGETS_DARK,
} from '../resources/styles/colours';
import {
  FONT_SIZE_STANDARD,
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_LARGE,
  FONT_SIZE_LOGO,
  FONT_SIZE_SMALL,
  FONT_WEIGHT_REGULAR,
} from 'resources/styles/typography';
import {FONT_SIZE_STANDARD_SMALL} from '../resources/styles/typography';
import {useTranslation} from 'react-i18next';
import Icon from 'react-native-vector-icons/dist/FontAwesome';
import {useSelector, useDispatch} from 'react-redux';
import {switchTheme} from '../util/theme/ThemeAction';
import {LightTheme, DarkTheme} from '../util/theme/Themes';
import {clearLoginUserData, getAllRegistrationData, insertLoginUserData} from '../database/DatabaseConfig';
import {useFocusEffect} from '@react-navigation/native';
import moment from 'moment';

export function SignInScreen({navigation}) {
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [passwordVisibility, setPasswordVisibility] = React.useState(true);
  const {signIn, signUp, signInGoogle} = React.useContext(MyContext);
  const [signUpData, setSignUpData] = React.useState([]);
  const theme = useSelector(state => state.ThemeReducer.theme);
  const dispatchTheme = useDispatch();
  const passwordRef = React.useRef();
  const {t} = useTranslation();
  const styles = getStyles(theme);

  useFocusEffect(
    React.useCallback(() => {
      const registrationData = getAllRegistrationData();
      if(registrationData) {
        setSignUpData(registrationData)
      }
    }, []),
  );

  const onSignIn = () => {    
    let isError = true;
    console.log('signUpData', signUpData)
    signUpData.map(item => {
      if(item.email == username && item.password == password) {
        const token = moment().unix();
        const data = {
          userId: item.userId,
          userFirstName: item.firstName,
          userLastName: item.lastName,
          userEmail: item.email,
          userPhoneNumber: item.phoneNumber,
          userToken: token,
        }
        signIn(token);
        try{
          clearLoginUserData()
          insertLoginUserData(data)
        } catch(error) {
          console.log('error', error)
        }
        isError = false;
        return true;
      }
    })
    if(isError) alert(t('Login.LoginError'))
  }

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
          onSubmitEditing={() => passwordRef.current.focus()}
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
          ref={passwordRef}
          onSubmitEditing={() => Keyboard.dismiss()}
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
            onPress={() => onSignIn()}>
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
            // disabled={username == '' || password == ''}
            onPress={() => navigation.navigate('Sign Up')}>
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
