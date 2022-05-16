import { StyleSheet, Dimensions } from "react-native";
import { FONT_SIZE_HEADING, FONT_SIZE_SMALL, FONT_SIZE_STANDARD_LARGE } from 'resources/styles/typography';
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
      padding: '2%',
    },
    textHeader: {
      textAlign: 'center',
      marginBottom: '2%',
      fontSize: FONT_SIZE_STANDARD_LARGE,
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    sichereZukunftTextHeader: {
      marginVertical: '2%',
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    viewInitialExplanation: {
      margin: '1%',
      padding: '2%',
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.SECONDARY_BORDER_COLOR
    },
    textInitialExplanation: {
      fontSize: FONT_SIZE_SMALL,
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    zieleView: {
  
    },
    topZieleView: {
      height: '50%'
    },
    bottomZieleView: {
      height: '50%'
    },
    pieChartsContainer: {
      flexDirection: 'row',
      backgroundColor: 'transparent',
    },
    pieChartContainer: {
      flex: 1,
      backgroundColor: 'transparent',
    },
    subtitleView: {
      flexDirection: 'row',
      justifyContent: 'center'
    },
    subTitleText: {
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    infoButton: {
      alignSelf: 'center',
      width: Dimensions.get("window").width / 15,
      height: Dimensions.get("window").width / 15,
      marginLeft: '3%',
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
    addGoalButton: {
      width: Dimensions.get("window").width / 5,
      height: Dimensions.get("window").width / 5,
      alignSelf: 'center',
      backgroundColor: 'transparent',
      borderColor: theme.RED_MARS,
      borderWidth: 3,
      borderRadius: 50,
      padding: '2%',
      marginTop: '10%',
      marginBottom: '5%'
    },
    addGoalButtonText: {
      alignSelf: 'center',
      color: theme.RED_MARS,
      fontSize: FONT_SIZE_HEADING,
      fontFamily: FONT_FAMILY_NETTO_PRO
    }
  });
  