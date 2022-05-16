import { StyleSheet, Dimensions } from "react-native";
import { FONT_SIZE_HEADING, FONT_SIZE_STANDARD_SMALL, FONT_SIZE_SMALL } from 'resources/styles/typography';
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";

export const getStyles = (theme) => StyleSheet.create({
    activityIndicator: {
      marginTop: '5%'
    },
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    mainContainer: {
      width: '100%',
      height: '100%',
      padding: '2%'
    },
    mainView: {
      height: '80%',
      justifyContent: 'center',
    },
    textHeader: {
      height: '10%',
      alignSelf: 'center',
      textAlign: 'center',
      marginHorizontal: '2%',
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    savingView: {
      paddingHorizontal: '2%',
      paddingVertical: '1%',
      marginBottom: '1%',
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.RED_MARS
    },
    savingText: {
      alignSelf: 'center',
      fontSize: FONT_SIZE_SMALL,
      color: theme.RED_MARS,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    srri3_7View: {
      paddingHorizontal: '2%',
      paddingVertical: '1%',
      marginBottom: '1%',
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.RED_MARS
    },
    anlageView: {
      width: '100%',
      flexDirection: 'row',
    },
    anlageTitleView: {
      flexDirection: 'row',
      flex: 2.2,
      marginVertical: '4%',
      marginRight: '1%',
    },
    anlageTitleText: {
      fontSize: FONT_SIZE_STANDARD_SMALL,
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    anlageTitleTextSrri: {
      fontSize: FONT_SIZE_SMALL,
      color: theme.TERTIARY_TEXT_COLOR,
      marginLeft: '2%',
      marginRight: '1%',
      alignSelf: 'center',
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    infoButton: {
      alignSelf: 'center',
      width: Dimensions.get("window").width / 15,
      height: Dimensions.get("window").width / 15,
      marginLeft: '2%',
      borderRadius: 50,
      borderWidth: 1,
      borderColor: theme.SECONDARY_BORDER_COLOR,
      backgroundColor: 'transparent',
    },
    infoButtonText: {
      alignSelf: 'center',
      fontSize: FONT_SIZE_SMALL,
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    textInputViewButton: {
      flex: 1,
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
      paddingRight: '2%',
      marginVertical: '1%',
      color: theme.RED_MARS,
      height: Dimensions.get("window").height / 20
    },
    textInputView: {
      width: '100%',
      flex: 1,
      textAlign: 'right',
      color: theme.RED_MARS,
    },
    viewExplanation: {
      margin: '2%',
      padding: '2%',
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.SECONDARY_BORDER_COLOR
    },
    textExplanation: {
      textAlign: 'center',
      fontSize: FONT_SIZE_SMALL,
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    continueButtonView: {
      height: '10%',
      alignItems: 'center'
    },
    continueButton: {
      width: '60%',
      borderRadius: 10,
      backgroundColor: theme.RED_MARS
    },
    continueButtonText: {
      paddingVertical: '2%',
      textAlign: 'center',
      color: theme.PRIMARY_BACKGROUND_COLOR,
      fontSize: FONT_SIZE_HEADING,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
  });