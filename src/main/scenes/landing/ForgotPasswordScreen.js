import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Image,
  FlatList,
} from "react-native";
import {
  FONT_WEIGHT_BOLD,
  FONT_SIZE_HEADING,
  FONT_WEIGHT_REGULAR,
  FONT_SIZE_STANDARD,
} from "resources/styles/typography";
import {
  GREEN_TARGETS,
  GREY_LIGHT,
  BLACK,
  WHITE,
  GREY_DARK,
  GREY_MEDIUM,
  GREY_EXTRA_LIGHT,
} from "resources/styles/colours";
import {
  DARK_BACKGROUND,
  GREEN_DARK,
  GREY_EXTRA_DARK,
  WHITE_DARK,
} from "../../resources/styles/colours";
import {
  FONT_SIZE_LARGE,
  FONT_SIZE_SMALL,
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_STANDARD_SMALL,
} from "../../resources/styles/typography";
import { useTranslation } from "react-i18next";
import { Icon } from "react-native-elements";
import { useSelector,useDispatch } from 'react-redux';

export function ForgotPasswordScreen({ navigation }) {
  const { t } = useTranslation();
  const [resetType, setResetType] = useState("Mail");
  const [country, setCountry] = useState(t("Language"));
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [emailValid, setEmailValid] = useState(false);
  const [numberValid, setNumberValid] = useState(false);
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const resetTypePhone = "Phone";
  const resetTypeMail = "Mail";
  
  const validateMail = (mail) => {
    let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;
    if (reg.test(mail) === false) {
      console.log("Your email address is not valid");
      setEmailValid(false);
      setEmail(mail);
      return false;
    } else {
      setEmailValid(true);
      setEmail(mail);
      console.log("Email address is valid");
    }
  };
  const validateNumber = (number) => {
    let reg = /^[\d ()]+$/;
    if (reg.test(number) === false) {
      console.log("Phone number is invalid");
      setNumberValid(false);
      setNumber(number);
      return false;
    } else {
      setNumberValid(true);
      setNumber(number);
      console.log("Phone number is valid");
      console.log(numberValid);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.h1View}>
        <Text style={styles.h1}>{t("ForgotPassword.h1")}</Text>
        <Text style={styles.h2}>{t("ForgotPassword.h2")}</Text>
      </View>
      {resetType === resetTypeMail ? (
        <View style={styles.textInputView}>
          <View style={styles.textInputBorder}>
            <TextInput
              style={styles.textInputField}
              placeholder={t("ForgotPassword.MailPlaceholder")}
              placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
              onChangeText={(text) => {
                validateMail(text);
              }}
            />
            {emailValid ? (
              <Icon
                name="checkmark-outline"
                color="green"
                type="ionicon"
                size={30}
                padding={4}
              />
            ) : email != "" && emailValid === false ? (
              <Icon
                name="close-outline"
                color="red"
                type="ionicon"
                size={30}
                padding={4}
              />
            ) : null}
          </View>
        </View>
      ) : (
        <View style={styles.textInputView}>
          <View style={styles.textInputBorder}>
            <Text style={styles.country}>{country}</Text>
            {/*TODO: this should be updated automaticly if u start ur number with a different area code like +49 for german. And The default will allways be set to the detected language*/}
            <TextInput
              style={styles.textInputField}
              placeholder={t("ForgotPassword.PhonePlaceholder")}
              placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
              onChangeText={(text) => {
                validateNumber(text);
              }}
            />
            {numberValid ? (
              <Icon
                name="checkmark-outline"
                color="green"
                type="ionicon"
                size={30}
                padding={4}
              />
            ) : number != "" && numberValid === false ? (
              <Icon
                name="close-outline"
                color="red"
                type="ionicon"
                size={30}
                padding={4}
              />
            ) : null}
          </View>
        </View>
      )}
      <View style={styles.resetButtonView}>

        {numberValid || emailValid ?
        <TouchableOpacity style={styles.resetButtonContainer} >
          <Text style={styles.buttonText}>{t("ForgotPassword.ResetButton")}</Text>
        </TouchableOpacity>
        :
        <TouchableOpacity style={styles.resetButtonContainerDisabled} disabled={true}>
          <Text style={styles.buttonText}>{t("ForgotPassword.ResetButton")}</Text>
        </TouchableOpacity>
        
}
      </View>
      <View
        style={{ flexDirection: "row", paddingHorizontal: 30, marginTop: "2%" }}
      >
        <View style={styles.lineView} />
        <Text style={styles.lineText}>Or</Text>
        <View style={styles.lineView} />
      </View>
      {resetType == resetTypeMail ? (
        <View>
          <TouchableOpacity
            style={styles.phoneResetView}
            onPress={() => {
              setResetType(resetTypePhone);
            }}
          >
            <Text style={styles.phoneResetText}>
              {t("ForgotPassword.ViaPhone")}
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View>
          <TouchableOpacity
            style={styles.phoneResetView}
            onPress={() => {
              setResetType(resetTypeMail);
            }}
          >
            <Text style={styles.phoneResetText}>
              {t("ForgotPassword.ViaEmail")}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const getStyles = (theme)=>StyleSheet.create({
  container: {
    flex: 1,

    justifyContent: "center",
  },
  h1: {
    fontSize: FONT_SIZE_LARGE,
    textAlign: "right",
    color: theme.ORANGE
  },
  h2: {
    fontSize: FONT_SIZE_STANDARD_LARGE,
    textAlign: "right",
    marginTop: "2%",
    color: theme.PRIMARY_TEXT_COLOR
  },
  h3: {
    fontSize: FONT_SIZE_SMALL,
    textAlign: "right",
    marginTop: "2%",
  },
  h1View: {
    paddingRight: "3%"
  },

  textInputView: { alignItems: "center", marginTop: "15%" },
  textInputBorder: {
    width: "85%",
    alignItems: "center",
    flexDirection: "row",

    justifyContent: "flex-start",
    //marginBottom:"2%",
    borderRadius: 5,
    borderBottomWidth: 1,
    borderColor: theme.PRIMARY_BORDER_COLOR,
  },

  textInputField: {
    width: "85%",
    color: theme.PRIMARY_TEXT_COLOR,
    height: 50,
  },
  resetButtonView: {
    marginTop: "5%",
    alignItems: "center",
  },
  resetButtonContainer: {
   marginTop: "2%",
    marginBottom: "2%",
    // textAlign: "center",
    paddingHorizontal: "3%",
    paddingVertical: "2%",
    backgroundColor: theme.PRIMARY_BUTTON_COLOR,
    borderRadius: 30,
  },
  resetButtonContainerDisabled: {
   marginTop: "2%",
    marginBottom: "2%",
    // textAlign: "center",
    paddingHorizontal: "3%",
    paddingVertical: "2%",
    backgroundColor: theme.SECONDARY_BUTTON_COLOR,
    borderRadius: 30,
  },
  resetButtonText: {
    //paddingHorizontal: "10%",
    // textAlign: "center",
    fontSize: FONT_SIZE_STANDARD,
    color: theme.PRIMARY_TEXT_COLOR
  },
  lineView: {
    backgroundColor: theme.PRIMARY_BORDER_COLOR,
    height: 1,
    flex: 1,
    alignSelf: "center",
  },
  lineText: {
    alignSelf: "center",
    paddingHorizontal: 5,
    fontSize: FONT_SIZE_SMALL,
    color: theme.TERTIARY_TEXT_COLOR,
  },
  phoneResetView: {
    alignItems: "center",
    backgroundColor: theme.PRIMARY_BACKGROUND_COLOR,
    marginTop: "2%",
  },
  phoneResetText: {
    backgroundColor: theme.PRIMARY_BACKGROUND_COLOR,
    fontSize: FONT_SIZE_SMALL,
    color: theme.TERTIARY_TEXT_COLOR,
  },
  country: {
    paddingBottom: "1%",
    paddingRight: "1%",
    borderRightWidth: 1,
    borderColor: theme.TERTIARY_TEXT_COLOR,
    color: theme.TERTIARY_TEXT_COLOR,
  },
  buttonText:{
    color:theme.BUTTON_TEXT_COLOR
  }
});
