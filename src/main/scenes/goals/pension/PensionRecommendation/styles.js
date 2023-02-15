import { StyleSheet, Dimensions } from 'react-native';
import {
  FONT_SIZE_HEADING,
  FONT_SIZE_STANDARD_SMALL,
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_SMALL_16,
} from 'resources/styles/typography';
import { FONT_FAMILY_NETTO_PRO } from 'resources/styles/fontfamily';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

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
    goalDateView: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      // backgroundColor: 'red'
    },
    dateTimePicker: {flex:1},
    goalDateText: {
      color: theme.RED_MARS,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      fontSize: FONT_SIZE_EXTRA_SMALL,
    },
    downArrow: { transform: [{ rotate: '90deg' }] },
    anlageTitleView: {
      flexDirection: 'row',
      flex: 2.2,
      marginRight: '1%',
      alignItems: 'center'
    },
    infoButton: {
      alignSelf: 'center',
      width: Dimensions.get('window').width / 20,
      height: Dimensions.get('window').width / 20,
      marginLeft: '2%',
      borderRadius: Dimensions.get('window').width / 10,
      borderWidth: 1,
      borderColor: theme.SECONDARY_BORDER_COLOR,
      backgroundColor: 'transparent',
    },
    infoButtonText: {
      alignSelf: 'center',
      fontSize: FONT_SIZE_EXTRA_SMALL,
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    sliderView: {
      marginVertical: '2%',
      backgroundColor: theme.PRIMARY_BACKGROUND_COLOR,
    },
    trackStyle: { height: 8, borderRadius: 6 },
    sliderStyle: {
      marginTop: '2%',
      width: '80%',
      alignSelf: 'center',
    },
    sliderThumbStyle: {
      borderRadius: 100,
      width: Dimensions.get('window').height / 40,
      height: Dimensions.get('window').height / 40,
      borderColor: theme.WHITE,
      borderWidth: 3,
    },
    horizontalSpace: {
      paddingHorizontal: wp('2%'),
    },
    textWhite: {
      fontSize: FONT_SIZE_SMALL_16,
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    textHeader: {
      fontSize: FONT_SIZE_SMALL_16,
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      opacity: 0.6,
    },
    centerText: {
      textAlign: 'center',
    },
    rowContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    textFooter: {
      fontSize: FONT_SIZE_SMALL_16,
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    continueButtonView: {
      marginVertical: hp('2%'),
    },
    continueButton: {
      height: hp('6%'),
      backgroundColor: theme.RED_MARS,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 10,
    },
    continueButtonText: {
      paddingVertical: '2%',
      textAlign: 'center',
      color: theme.PRIMARY_BACKGROUND_COLOR,
      fontSize: FONT_SIZE_HEADING,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
  });
