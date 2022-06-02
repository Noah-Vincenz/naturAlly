import { StyleSheet, Dimensions } from "react-native";
import { FONT_SIZE_HEADING, FONT_SIZE_STANDARD_SMALL, FONT_SIZE_SMALL } from 'resources/styles/typography';
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { WHITE_DARK, PINK } from "resources/styles/colours";

export const getStyles = (theme) => StyleSheet.create({
    activityIndicator: {
      marginTop: '5%'
    },
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    dateTimePicker: {
    },
    mainContainer: {
      width: '100%',
      height: '100%',
      padding: '2%'
    },
    goalDateView: {
      flexDirection:'row',
      justifyContent:'space-between',
      width:'94%',
      alignSelf:'center'
    },
    goalDateText: {
      color: PINK,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    anlageTitleView: {
      flexDirection: 'row',
      flex: 2.2,
      marginRight: '1%',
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
    sliderView: {
      marginVertical: '2%',
      backgroundColor: theme.PRIMARY_BACKGROUND_COLOR
    },
    sliderStyle: {
      width: '80%',
      alignSelf: 'center',
      marginTop: '2%'
    },
    sliderThumbStyle: {
      borderRadius: 100,
      borderColor:WHITE_DARK,
      borderWidth:2,
      width: Dimensions.get("window").height / 30,
      height: Dimensions.get("window").height / 30,
    },
    textHeader: {
      fontSize: FONT_SIZE_STANDARD_SMALL,
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      opacity:0.6
    },
    textFooter: {
      fontSize: FONT_SIZE_STANDARD_SMALL,
      paddingBottom: '1%',
      color: theme.RED_MARS,
      alignSelf: 'center',
      marginTop: '-3%',
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    textHeader1:{
      color:theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_STANDARD_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    textHeaderfirst:{
      fontSize: FONT_SIZE_STANDARD_SMALL,
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    rangeSliderHeader:{
      width:'93%',
      alignSelf:'center',
      flexDirection:'row',
      justifyContent:'space-between'
    },
    continueButtonView: {
      //height: '10%',
      alignItems: 'center',
      //marginBottom: '10%'
      //backgroundColor:'red',
      width:'93%',
      alignSelf:'center'
    },
    buttonContainer:{
      width:'93%',
      alignSelf:'center'
    },
    continueButton: {
      width: '60%',
      borderRadius: 10,
      backgroundColor: theme.RED_MARS,
    },
    continueButtonText: {
      paddingVertical: '2%',
      textAlign: 'center',
      color: theme.PRIMARY_BACKGROUND_COLOR,
      fontSize: FONT_SIZE_HEADING,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
  });