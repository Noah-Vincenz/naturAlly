import {StyleSheet, Dimensions} from 'react-native';
import {
  FONT_SIZE_HEADING,
  FONT_SIZE_STANDARD_SMALL,
  FONT_SIZE_SMALL,
} from 'resources/styles/typography';
import {FONT_FAMILY_NETTO_PRO} from 'resources/styles/fontfamily';
import {
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_SMALL_16,
} from '../../../../resources/styles/typography';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { GREY_DARK_EXTRA, GREY_EXTRA_DARK_1 } from '../../../../resources/styles/colours';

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
      padding: '1%',
      flexDirection: 'row',
      marginTop: '0.5%',
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderWidth: 0.5,
      borderBottomWidth: 0,
    },
    sectionHeaderTitleText: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    sectionHeaderAmountText: {
      fontSize: FONT_SIZE_STANDARD_SMALL,
      color: theme.RED_MARS,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    sectionHeaderIcon: {
      alignSelf: 'center',
      position: 'absolute',
      right: 1,
    },
    sectionContent: {},
    statusView: {},
    selectedLabelStyle: {
      color: theme.SECONDARY_TEXT_COLOR,
      backgroundColor: 'transparent',
    },
    explanationTextView: {
      paddingHorizontal: '1%',
      // borderColor: theme.PRIMARY_BORDER_COLOR,
      // borderLeftWidth: 0.5,
      // borderRightWidth: 0.5
    },
    explanationText: {
      textAlign: 'justify',
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_EXTRA_SMALL,
      paddingBottom: '1%',
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    block: {
      backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      borderRadius: 10,
      marginVertical: hp('1.5%'),
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: GREY_EXTRA_DARK_1,
      padding:10
    },
    fontSize16: {
      fontSize: FONT_SIZE_SMALL_16,
      marginVertical: 10,
      marginLeft: 4,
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
    assetView: {},
    assetTitleTextInputView: {
      flex: 2.2,
      marginVertical: '4%',
      marginRight: '1%',
      fontSize: FONT_SIZE_STANDARD_SMALL,
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    assetValueTextInputView: {
      flex: 1,
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
      textAlign: 'right',
      paddingHorizontal: '2%',
      marginTop: '1.5%',
      alignSelf: 'center',
      marginBottom: '1%',
      color: theme.RED_MARS,
      height: Dimensions.get('window').height / 20,
    },
    addAssetButton: {
      width: '100%',
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
      padding: '3%',
    },
    addAssetButtonText: {
      alignSelf: 'center',
      fontSize: FONT_SIZE_SMALL,
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    buttonView: {
      height: hp('6%'),
      backgroundColor: theme.RED_MARS,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 10,
      marginVertical: hp('2%'),
    },
    assetBodyView: {
      borderColor: theme.SECONDARY_BORDER_COLOR,
      marginHorizontal: '1%',
      paddingHorizontal: '1%',
      borderBottomLeftRadius: 5,
      borderBottomRightRadius: 5,
      borderWidth: 1,
      borderTopWidth: 0,
      height: Dimensions.get('window').height / 8,
      marginBottom: '1%',
    },
    assetContentView: {
      flexDirection: 'row',
    },
    removeAssetButton: {
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
      alignSelf: 'center',
      marginTop: '1%',
      padding: '2%',
      borderRadius: 10,
    },
    removeAssetButtonText: {
      textAlign: 'center',
      fontSize: FONT_SIZE_SMALL,
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    dropDownPickerView: {
      zIndex: 10,
    },
    dropDownStyle: {
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
      borderColor: theme.SECONDARY_BORDER_COLOR,
      borderWidth: 1,
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0,
    },
    dropDownDropDownStyle: {
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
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
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderBottomWidth: 0.5,
    },
    selectedDropDownItemText: {
      fontSize: FONT_SIZE_SMALL,
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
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
      width: '60%',
      borderRadius: 10,
      backgroundColor: theme.RED_MARS,
    },
    continueButtonText: {
      paddingVertical: '2%',
      textAlign: 'center',
      color: theme.PRIMARY_BACKGROUND_COLOR,
      fontSize: FONT_SIZE_HEADING,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
  });
