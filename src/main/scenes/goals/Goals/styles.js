import { StyleSheet, Dimensions } from 'react-native';
import {
  FONT_SIZE_HEADING,
  FONT_SIZE_SMALL,
  FONT_SIZE_STANDARD_LARGE,
} from 'resources/styles/typography';
import { FONT_FAMILY_NETTO_PRO } from 'resources/styles/fontfamily';
import {
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_SMALL_10,
  FONT_SIZE_SMALL_16,
  FONT_SIZE_STANDARD,
} from '../../../resources/styles/typography';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  GREY_MEDIUM,
  RED_MARS_DARK,
} from '../../../resources/styles/colours';

export const getStyles = theme =>
  StyleSheet.create({
    activityIndicator: {
      marginTop: '5%',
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
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    sichereZukunftTextHeader: {
      marginVertical: '2%',
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    viewInitialExplanation: {
      margin: '1%',
      padding: '2%',
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.SECONDARY_BORDER_COLOR,
    },
    textInitialExplanation: {
      fontSize: FONT_SIZE_SMALL,
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    zieleView: {},
    topZieleView: {},
    bottomZieleView: {},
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
      justifyContent: 'center',
    },
    subTitleText: {
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    infoButton: {
      alignSelf: 'center',
      width: Dimensions.get('window').width / 15,
      height: Dimensions.get('window').width / 15,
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
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    addGoalButton: {
      width: Dimensions.get('window').width / 5,
      height: Dimensions.get('window').width / 5,
      alignSelf: 'center',
      backgroundColor: 'transparent',
      borderColor: theme.RED_MARS,
      borderWidth: 3,
      borderRadius: 50,
      padding: '2%',
      marginTop: '10%',
      marginBottom: '5%',
    },
    addGoalButtonText: {
      alignSelf: 'center',
      color: theme.RED_MARS,
      fontSize: FONT_SIZE_HEADING,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    mainContainer: {
      flex: 1,
      marginHorizontal: wp('4%'),
      marginVertical: hp('3%'),
    },
    label: {
      fontSize: FONT_SIZE_SMALL_16,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
      marginBottom: 20,
    },
    naturallyRecommendslabel: {
      fontSize: FONT_SIZE_SMALL_16,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
      marginTop: 10,
      marginBottom: 20,
    },
    block: {
      backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      borderRadius: 10,
      marginVertical: hp('1.5%'),
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: theme.TERTIARY_BACKGROUND_COLOR,
    },
    labelText: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.SECONDARY_TEXT_COLOR,
    },
    labelTextTwo: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.SECONDARY_TEXT_COLOR,
      paddingBottom: 12
    },
    labelText1:{
      fontSize: 13,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.SECONDARY_TEXT_COLOR,

    },
    rawContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      // margin: 8,
      paddingLeft: 10,
      paddingRight: 10
    },
    underLine: {
      borderBottomWidth: 1,
      borderBottomColor: theme.GREY_PRIMARY,
      width: wp('25%'),
      justifyContent: 'flex-end',
      flexDirection: 'row',
    },
    underLiner: {
      borderBottomWidth: 1,
      borderBottomColor: theme.GREY_PRIMARY,
      width: wp('25%'),
      justifyContent: 'flex-end',
      flexDirection: 'row',
      marginBottom:10
    },
    marsTextColor: {
      color: RED_MARS_DARK,
    },
    height10: {
      height: hp('10%'),
    },
    height: {
      height: hp('5%'),
    },
    separator: {
      borderWidth: 1,
      borderColor: theme.TERTIARY_TEXT_COLOR,
      marginVertical: hp('3%'),
      opacity: 0.2,
    },
    monthlyRowStyle: {
      flex: 1,
      alignItems: 'center',
      flexDirection: 'row',
      marginBottom: 8,
      paddingBottom: 10,
    },
    monthlyRowContainer: {
      flex: 1,
      alignItems: 'center',
      flexDirection: 'row',
    },
    fontSmall: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
    },
    progressBlock: {
      width: Dimensions.get('window').width / 2.3,
      marginVertical: hp('2%'),
      borderWidth: 1,
      borderColor: theme.TERTIARY_BACKGROUND_COLOR,
      borderRadius: 15,
      flex: 1,
      marginHorizontal: 5,
    },
    progressContainer: {
      backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      borderTopLeftRadius: 15,
      borderTopRightRadius: 15,
    },
    centerView: { alignItems: 'center', justifyContent: 'center', height: 200 },
    ringView: {
      height: 60,
      width: 60,
      borderRadius: 30,
      borderWidth: 5,
      borderColor: theme.SECONDARY_TEXT_COLOR,
      justifyContent: 'center',
      alignItems: 'center',
    },
    roundView: {
      backgroundColor: theme.RED_MARS,
      height: 40,
      width: 40,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    plusContainer: { position: 'absolute', bottom: 7 },
    plusText: { color: theme.BUTTON_TEXT_COLOR, fontSize: FONT_SIZE_STANDARD },
    primaryTextColor: {
      color: theme.PRIMARY_TEXT_COLOR,
    },
    rawView: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 5,
      paddingVertical: 10,
    },
    dataContainer: {
      // backgroundColor: '#0E0E0E'

    },
    line: {
      borderWidth: 1,
      borderColor: theme.TERTIARY_BACKGROUND_COLOR,
    },
    buttonView: {
      height: hp('6%'),
      backgroundColor: theme.RED_MARS,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 10,
    },
    upperCase: {
      textTransform: 'uppercase',
    },
    twoLineContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 5,
      paddingVertical: 5,
      alignItems: 'center',
    },
    secondRowContainer: { width: '70%', justifyContent: 'flex-start' },




    //adi style

    adibox: {
      backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      borderRadius: 10,
      // alignSelf: 'center',
      marginLeft: 10,
      paddingTop: 20

    },
    adirow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingBottom: 20,
      paddingLeft: 10,
      paddingRight: 10,
      paddingTop: 0,
    },
    aditext: {
      fontSize: FONT_SIZE_SMALL_16,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
    },
    aditexts: {
      fontSize: 13,
      position:'relative',
      top:3,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: 'grey',

    },
    adinumber: {
      color: RED_MARS_DARK,
      paddingBottom: 10

    },




  });
