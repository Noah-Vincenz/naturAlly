import React from 'react';
import { Text, View, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING } from 'resources/styles/typography';
import { WHITE, SECONDARY } from 'resources/styles/colours'
import { MyContext } from '../util/Context';
import { GREEN_MINT, GREEN_KELLY, GREEN_SACRAMENTO, GREEN_TARGETS, GREY_DARK, GREY_LIGHT, GREY_MEDIUM, BLUE_MEDIUM, BLUE_DARK, GREEN_FOREST, GREY_EXTRA_LIGHT } from '../resources/styles/colours';
import { FONT_SIZE_STANDARD, FONT_SIZE_LOGO, FONT_SIZE_SMALL, FONT_WEIGHT_REGULAR } from 'resources/styles/typography';

export function SignInScreen({ navigation }) {
    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');
  
    const { signIn, signUp } = React.useContext(MyContext);
  
    return (
      <View style={styles.container}>
        <View style={styles.logoView}>
          <Image
            source={require('resources/img/naturAlly-logo-text.png')}
            style={styles.logoImg}
          />
        </View>
        <View style={styles.textInputView}>
          <TextInput style={styles.textInput}
            placeholder="Username"
            value={username}
            onChangeText={setUsername}
            textContentType="oneTimeCode" // to hide password suggestion in keyboard
            autoCapitalize='none'
          />
        </View>
        <View style={styles.textInputView}>
          <TextInput style={[styles.textInput, styles.textInputPassword]}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            textContentType="oneTimeCode" // to hide password suggestion in keyboard
            autoCapitalize='none'
          />
          <TouchableOpacity style={styles.forgotButton}>
            <Text style={styles.forgotButtonText}>Forgot Password</Text>
          </TouchableOpacity>
        </View>
        {/* to be changed for PROD*/}
        {/* <TouchableOpacity style={styles.buttonStyles} onPress={() => signIn({ username, password })}> */}
        <TouchableOpacity style={username != '' && password != '' ? styles.signInButton : [styles.signInButton, styles.buttonDisabled]} disabled={username == '' || password == ''} onPress={() => signIn({ username, password })}>
          <Text style={styles.buttonText}>Sign in</Text>
        </TouchableOpacity>
        <TouchableOpacity style={username != '' && password != '' ? styles.signUpButton : [styles.signUpButton, styles.buttonDisabled]} disabled={username == '' || password == ''} onPress={() => signUp({ username, password })}>
          <Text style={styles.signUpButtonText}>Sign up</Text>
        </TouchableOpacity>
      </View>
    );
}

const styles = StyleSheet.create({
    container:{
      backgroundColor: GREY_EXTRA_LIGHT,
      flex: 1,
      alignItems: 'center',
    },
    logoView: {
      width: '70%',
      height: '30%',
      marginTop: '30%',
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
      backgroundColor: GREY_MEDIUM,
      borderRadius: 25,
      borderWidth: 1,
      borderColor: GREY_DARK,
      height: 50,
      marginBottom: '2%',
      justifyContent: 'flex-start',
      padding: '2%',
      flexDirection: 'row',
    },
    textInput: {
      width: '100%',
      color: GREY_DARK,
      fontSize: FONT_SIZE_STANDARD,
    },
    textInputPassword: {
      color: GREY_DARK,
      fontSize: FONT_SIZE_STANDARD,
      flex: 1.4
    },
    forgotButton: {
      flex: 1,
      alignSelf: 'center'
    },
    forgotButtonText: {
      color: WHITE,
      fontSize: FONT_SIZE_SMALL,
    },
    buttonText: {
      color: WHITE,
      fontWeight: FONT_WEIGHT_BOLD,
      fontSize: FONT_SIZE_HEADING,
      textAlign: 'center'
    },
    signInButton: {
      marginTop: '5%',
      marginBottom: '2%',
      textAlign: 'center',
      padding: '2%',
      backgroundColor: GREEN_TARGETS,
      width: '50%',
      borderRadius: 30,
    },
    signUpButton: {
      backgroundColor: GREEN_TARGETS,
      textAlign: 'center',
      padding: '2%',
      width: '50%',
      borderRadius: 30,
    },
    buttonDisabled: {
      backgroundColor: GREY_LIGHT
    },
    signUpButtonText: {
      color: WHITE,
      fontWeight: FONT_WEIGHT_REGULAR,
      fontSize: FONT_SIZE_STANDARD,
      textAlign: 'center',
    },
  });