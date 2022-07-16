import React from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Keyboard,
  ScrollView,
} from 'react-native';
import {MyContext} from '../util/Context';
import {useTranslation} from 'react-i18next';
import Icon from 'react-native-vector-icons/dist/FontAwesome';
import {useSelector, useDispatch} from 'react-redux';
import {insertRegistrationData} from '../database/DatabaseConfig';

export function SignUpScreen({navigation}) {
  const [firstName, setFirstName] = React.useState('');
  const [lastName, setLastName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phoneNumber, setPhoneNumber] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [passwordVisibility, setPasswordVisibility] = React.useState(true);
  const [confirmPasswordVisibility, setConfirmPasswordVisibility] =
    React.useState(true);
  const [isDisabled, setIsDisabled] = React.useState(true);
  const {signIn, signUp, signInGoogle} = React.useContext(MyContext);
  const theme = useSelector(state => state.ThemeReducer.theme);
  const dispatchTheme = useDispatch();
  const lastNameRef = React.useRef();
  const emailRef = React.useRef();
  const phoneNumberRef = React.useRef();
  const passwordRef = React.useRef();
  const confirmPasswordRef = React.useRef();
  const {t} = useTranslation();
  const styles = getStyles(theme);

  const checkIsEmpty = () => {
    if (
      firstName == '' ||
      lastName == '' ||
      email == '' ||
      phoneNumber == '' ||
      password == '' ||
      confirmPassword == ''
    ) {
      return true;
    }
    return false;
  };

  const registration = () => {
    if (password !== confirmPassword) {
      alert(t('SignUp.alertPasswordMatch'));
    } else {
      try{
        const data = {
          firstName: firstName,
          lastName: lastName,
          email: email,
          phoneNumber: phoneNumber,
          password: password,
        };
        insertRegistrationData(data)
        navigation.navigate('Sign In')
      } catch(error) {
        console.log('error--signUp-->', error)
      }
    }
  };

  return (
    <ScrollView
      contentContainerStyle={{flexGrow: 1}}
      keyboardShouldPersistTaps="handled">
      <TouchableOpacity
        style={styles.container}
        activeOpacity={1}
        onPress={() => Keyboard.dismiss()}>
        <View style={styles.logoView}>
          {theme.mode === 'Dark' ? (
            <Image
              source={require('resources/img/naturAlly-logo-dark.png')}
              style={styles.logoImg}
            />
          ) : (
            <Image
              source={require('resources/img/naturAlly-logo-dark.png')}
              style={styles.logoImg}
            />
          )}
        </View>

        <View style={styles.textInputView}>
          <TextInput
            style={styles.textInputField}
            placeholder={t('SignUp.FirstNamePlaceholder')}
            placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
            value={firstName}
            onChangeText={setFirstName}
            textContentType="name"
            autoCapitalize="none"
            returnKeyType="next"
            autoFocus={true}
            onSubmitEditing={() => lastNameRef.current.focus()}
          />
          <Icon
            name="user"
            color={theme.PRIMARY_TEXT_COLOR}
            type="font-awesome"
            size={20}
            padding={4}
          />
        </View>
        <View style={styles.textInputView}>
          <TextInput
            style={styles.textInputField}
            placeholder={t('SignUp.LastNamePlaceholder')}
            placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
            value={lastName}
            onChangeText={setLastName}
            textContentType="name"
            autoCapitalize="none"
            returnKeyType="next"
            ref={lastNameRef}
            onSubmitEditing={() => emailRef.current.focus()}
          />
          <Icon
            name="user"
            color={theme.PRIMARY_TEXT_COLOR}
            type="font-awesome"
            size={20}
            padding={4}
          />
        </View>
        <View style={[styles.textInputView, {}]}>
          <TextInput
            style={styles.textInputField}
            placeholder={t('SignUp.EmailPlaceholder')}
            placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
            value={email}
            onChangeText={setEmail}
            textContentType="emailAddress"
            autoCapitalize="none"
            keyboardType="email-address"
            returnKeyType="next"
            ref={emailRef}
            onSubmitEditing={() => phoneNumberRef.current.focus()}
          />
          <Icon
            name="envelope-o"
            color={theme.PRIMARY_TEXT_COLOR}
            type="font-awesome"
            size={18}
            padding={4}
          />
        </View>
        <View style={styles.textInputView}>
          <TextInput
            style={styles.textInputField}
            placeholder={t('SignUp.PhonePlaceholder')}
            placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            textContentType="telephoneNumber"
            autoCapitalize="none"
            keyboardType="name-phone-pad"
            returnKeyType="next"
            ref={phoneNumberRef}
            onSubmitEditing={() => passwordRef.current.focus()}
          />
          <Icon
            name="phone"
            color={theme.PRIMARY_TEXT_COLOR}
            type="font-awesome"
            size={20}
            padding={4}
          />
        </View>
        <View style={styles.textInputView}>
          <TextInput
            style={styles.textInputField}
            placeholder={t('SignUp.CreatePasswordPlaceholder')}
            placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={passwordVisibility}
            textContentType="oneTimeCode" // to hide password suggestion in keyboard
            autoCapitalize="none"
            returnKeyType="done"
            ref={passwordRef}
            onSubmitEditing={() => confirmPasswordRef.current.focus()}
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

        <View style={styles.textInputView}>
          <TextInput
            style={styles.textInputField}
            placeholder={t('SignUp.ConfirmPasswordPlaceholder')}
            placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={confirmPasswordVisibility}
            textContentType="oneTimeCode" // to hide password suggestion in keyboard
            autoCapitalize="none"
            returnKeyType="done"
            onSubmitEditing={() => Keyboard.dismiss()}
            ref={confirmPasswordRef}
          />
          <TouchableOpacity
            onPressOut={() => {
              setConfirmPasswordVisibility(true);
            }}
            onPressIn={() => {
              setConfirmPasswordVisibility(false);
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
        <TouchableOpacity
          style={styles.nextBtnView}
          onPress={() => registration()}
          disabled={checkIsEmpty()}>
          <Icon
            name="long-arrow-right"
            color={theme.PRIMARY_TEXT_COLOR}
            type="font-awesome"
            size={30}
            padding={4}
            backgroundColor={theme.PRIMARY_BACKGROUND_COLOR}
          />
        </TouchableOpacity>
        <View style={styles.rawText}>
          <Text style={styles.accountText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Sign In')}>
            <Text style={styles.sigInText}>{'Sign in'}</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </ScrollView>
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
      height: '20%',
      marginTop: '10%',
      marginBottom: '5%',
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
      borderRadius: 5,
      borderBottomWidth: 1,
      borderColor: theme.PRIMARY_BORDER_COLOR,
    },
    textInputField: {
      width: '94%',
      marginTop: '1%',
      height: 50,
      justifyContent: 'flex-start',
      color: theme.PRIMARY_BUTTON_COLOR,
      flexDirection: 'row',
    },
    nextBtnView: {
      height: 50,
      width: 50,
      borderRadius: 25,
      backgroundColor: theme.PRIMARY_BUTTON_COLOR,
      marginVertical: 20,
      alignContent: 'center',
      justifyContent: 'center',
      alignItems: 'center',
    },
    rawText: {
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    },
    sigInText: {
      color: theme.PRIMARY_BUTTON_COLOR,
      textAlign: 'center',
      marginLeft: 12,
    },
    accountText: {color: theme.TERTIARY_TEXT_COLOR, textAlign: 'center'},
  });
