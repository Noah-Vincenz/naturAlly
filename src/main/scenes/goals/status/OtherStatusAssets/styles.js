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
import {
  GREY_DARK_EXTRA,
  GREY_DARK_EXTRA_1,
  GREY_EXTRA_DARK_1,
} from '../../../../resources/styles/colours';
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
      paddingVertical: '1%',
    },
    mainView: {
      height: '90%',
    },
    accordion: {
      width: '100%',
    },
    sectionHeader: {
      // padding: '1%',
      // flexDirection: 'row',
      // marginTop: '0.5%',
      // borderColor: theme.PRIMARY_BORDER_COLOR,
      // borderWidth: 0.5,
      // borderBottomWidth: 0,
      padding: '4%',
      flexDirection: 'row',
      backgroundColor: GREY_DARK_EXTRA_1,
      marginVertical: hp('0.5%'),
      alignItems: 'center',
    },
    sectionHeaderTitleText: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      fontSize: FONT_SIZE_EXTRA_SMALL,
      marginBottom: 5,
    },
    sectionHeaderAmountText: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
      color: theme.RED_MARS,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    sectionHeaderIcon: {
      alignSelf: 'center',
      position: 'absolute',
      right: 10,
    },
    sectionContent: {},
    statusView: {},
    selectedLabelStyle: {
      color: theme.SECONDARY_TEXT_COLOR,
      backgroundColor: 'transparent',
    },
    explanationTextView: {
      paddingHorizontal: wp('4%'),
    },
    explanationText: {
      textAlign: 'justify',
      color: theme.SECONDARY_TEXT_COLOR,
      fontSize: FONT_SIZE_EXTRA_SMALL,
      paddingBottom: '1%',
      fontFamily: FONT_FAMILY_NETTO_PRO,
      opacity: 0.6,
    },
    textHeader: {
      fontSize: FONT_SIZE_STANDARD_SMALL,
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    sliderStyle: {
      alignSelf: 'center',
      width: '80%',
    },
    sliderFooterText: {
      fontSize: FONT_SIZE_STANDARD_SMALL,
      color: theme.RED_MARS,
      marginTop: '1%',
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    sliderThumbStyle: {
      borderRadius: 100,
      width: Dimensions.get('window').height / 30,
      height: Dimensions.get('window').height / 30,
    },
    statusViewIncome: {
      flex: 1,
      width: '100%',
      justifyContent: 'center',
    },
    assetView: { marginVertical: hp('1%'), width: '95%', alignSelf: 'center' },
    assetTitleTextInputView: {
      flex: 2.2,
      marginVertical: '4%',
      marginRight: '1%',
      fontSize: FONT_SIZE_EXTRA_SMALL,
      color: theme.RED_MARS,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      borderBottomWidth: 1,
      borderBottomColor: theme.RED_MARS,
    },
    assetValueTextInputView: {
      width: '40%',
      textAlign: 'right',
      paddingHorizontal: '2%',
      marginTop: '1.5%',
      alignSelf: 'center',
      marginBottom: '1%',
      color: theme.RED_MARS,
      fontSize: FONT_SIZE_STANDARD_SMALL,
      borderBottomWidth: 2,
      borderBottomColor: theme.SECONDARY_BACKGROUND_COLOR,
    },
    addAssetButton: {
      width: '92%',
      backgroundColor: theme.RED_MARS,
      padding: '3%',
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      borderRadius: 10,
      marginVertical: hp('1%'),
    },
    addAssetButtonText: {
      alignSelf: 'center',
      fontSize: FONT_SIZE_SMALL,
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      textTransform: 'uppercase',
    },
    rowColum: {flex: 0.5, margin: 5, marginHorizontal: 10},
    assetBodyView: {
      borderColor: GREY_EXTRA_DARK_1,
      marginHorizontal: '1%',
      borderBottomLeftRadius: 10,
      borderBottomRightRadius: 10,
      borderWidth: 1,
      borderTopWidth: 0,
      marginBottom: '1%',
    },
    assetContentView: {
      flexDirection: 'row',
    },
    inputParagraphText: {
      color: theme.SECONDARY_TEXT_COLOR,
      opacity: 0.6,
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    removeAssetButton: {
      backgroundColor: theme.TERTIARY_TEXT_COLOR,
      paddingVertical: '2%',
      borderBottomLeftRadius: 10,
      borderBottomRightRadius: 10,
    },
    removeAssetButtonText: {
      textAlign: 'center',
      fontSize: FONT_SIZE_SMALL,
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      textTransform: 'uppercase',
    },
    dropDownPickerView: {
      zIndex: 10,
    },
    dropDownStyle: {
      backgroundColor: GREY_DARK_EXTRA,
      borderColor: GREY_EXTRA_DARK_1,
      borderWidth: 1,
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0,
    },
    dropDownDropDownStyle: {
      backgroundColor: GREY_DARK_EXTRA,
      borderWidth: 0,
      borderRadius: 0,
      alignSelf: 'center',
    },
    dropDownContainerStyle: {
      paddingHorizontal: '1%',
      color: theme.SECONDARY_TEXT_COLOR,
    },
    dropDownItem: {
      justifyContent: 'flex-start',
      backgroundColor: GREY_DARK_EXTRA,
      borderColor: theme.PRIMARY_BORDER_COLOR,
    },
    selectedDropDownItemText: {
      fontSize: FONT_SIZE_SMALL,
      backgroundColor: GREY_DARK_EXTRA,
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    unselectedDropDownItemText: {
      fontSize: FONT_SIZE_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    continueButton: {
      alignSelf: 'center',
      marginVertical: '8%',
      width: '48%',
      borderRadius: 10,
      backgroundColor: theme.RED_MARS,
    },
    continueButtonText: {
      paddingVertical: '10%',
      textAlign: 'center',
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_STANDARD_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      textTransform: 'uppercase',
    },
    bgColor: {
      backgroundColor: GREY_DARK_EXTRA_1,
    },
    buttonContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginHorizontal: wp('3%'),
    },
    textLabel: {
      fontSize: FONT_SIZE_SMALL_16,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
    },
    verticalSpacing: {
      marginTop: hp('1%'),
      marginBottom: hp('2%'),
      marginLeft: wp('2%'),
    },
  });
