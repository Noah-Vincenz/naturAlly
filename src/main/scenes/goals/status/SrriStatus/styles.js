import { StyleSheet, Dimensions, Platform } from 'react-native';
import {
  FONT_SIZE_HEADING,
  FONT_SIZE_STANDARD_SMALL,
  FONT_SIZE_SMALL,
} from 'resources/styles/typography';
import { FONT_FAMILY_NETTO_PRO } from 'resources/styles/fontfamily';
import {
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_SMALL_16,
} from '../../../../resources/styles/typography';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  GREY_EXTRA_DARK_1,
} from '../../../../resources/styles/colours';

export const getStyles = (theme, themeColor) =>
  StyleSheet.create({
    activityIndicator: {
      marginTop: '5%',
    },
    container: {
      flexGrow: 1,
      // alignItems: 'center',
      // justifyContent: 'center',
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
      marginVertical: hp('1%'),

    },

    sectionHeader: {
      padding: '4%',
      flexDirection: 'row',
      backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      marginVertical: hp('0.5%'),
      alignItems: 'center',
      borderRadius: 10,
      // borderWidth: 0.5,
      // borderBottomWidth: 5,
    },
    sectionHeaderTitleText: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      fontSize: FONT_SIZE_EXTRA_SMALL,
      marginBottom: 5,
    },
    greyTextColor: {
      color: theme.SECONDARY_TEXT_COLOR,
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
      // borderColor: theme.PRIMARY_BORDER_COLOR,
      // borderLeftWidth: 0.5,
      // borderRightWidth: 0.5,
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
    sliderView: {
      marginVertical: hp('1%'),
      width: '90%',
      alignSelf: 'center',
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
      width: Dimensions.get('window').height / 40,
      height: Dimensions.get('window').height / 40,
      borderColor: theme.WHITE,
      borderWidth: 3,
    },
    statusViewIncome: {
      flex: 1,
      width: '100%',
      justifyContent: 'center',
    },
    assetView: {
       marginVertical: hp('1%'), 
       width: '95%', 
       alignSelf: 'center',
       
  },
    textLabel: {
      color: theme.PRIMARY_TEXT_COLOR,
      opacity: 0.6,
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    assetTitleTextInputView: {
      flex: 2.2,
      borderBottomWidth: 1,
      borderBottomColor: theme.RED_MARS,
      marginVertical: '3%',
      // marginRight: '1%',
      fontSize: FONT_SIZE_EXTRA_SMALL,
      color: theme.RED_MARS,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    rowColum: { flex: 0.5, margin: 5, marginHorizontal: 10 },
    assetValueTextInputView: {
      flex: 1,
      backgroundColor: theme.TERTIARY_TEXT_COLOR,
      textAlign: 'right',
      alignSelf: 'center',
      paddingHorizontal: '2%',
      marginTop: '1.5%',
      marginBottom: '1%',
      color: theme.RED_MARS,
      height: Dimensions.get('window').height / 20,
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
      color: theme.WHITE_DARK,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      textTransform: 'uppercase',
    },
    assetBodyView: {
      borderColor: GREY_EXTRA_DARK_1,
      marginHorizontal: '1%',
      // paddingHorizontal: '1%',
      borderBottomLeftRadius: 10,
      borderBottomRightRadius: 10,
      borderWidth: 1,
      borderTopWidth: 0,
      // height: Dimensions.get('window').height / 8,
      marginBottom: '1%',
    },
    assetContentView: {
      flexDirection: 'row',
    },
    removeAssetButton: {
      backgroundColor: theme.TERTIARY_TEXT_COLOR,
      // alignSelf: 'center',
      // marginTop: '1%',
      paddingVertical: '2%',
      borderBottomLeftRadius: 10,
      borderBottomRightRadius: 10,
      // borderRadius: 10,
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
      backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      borderColor: GREY_EXTRA_DARK_1,
      borderWidth: 1,
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0,
    
      
    },
    dropDownDropDownStyle: {
       backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,    
      borderWidth: 0,
      borderRadius: 0,
      alignSelf: 'center',
      height:200
    },
    // dropDownContainerStyle: {
    //   paddingHorizontal: '1%',
    //    color: theme.SECONDARY_TEXT_COLOR,
    //    backgroundColor:theme.TERTIARY_BACKGROUND_COLOR,
    //    borderColor: theme.TERTIARY_BACKGROUND_COLOR,
    // },
    dropDownItem: {
      justifyContent: 'flex-start',
      backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderBottomWidth: 0.5,
    },
    selectedDropDownItemText: {
      fontSize: FONT_SIZE_SMALL,
      backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    unselectedDropDownItemText: {
      fontSize: FONT_SIZE_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    continueButton: {
      alignSelf: 'center',
      marginVertical: '4%',
      width: '60%',
      borderRadius: 10,
      backgroundColor: theme.RED_MARS,
    },
    continueButtonText: {
      paddingVertical: '4%',
      textAlign: 'center',
      color: theme.WHITE_DARK,
      fontSize: FONT_SIZE_STANDARD_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      textTransform: 'uppercase',
    },
    textLabel: {
      fontSize: FONT_SIZE_SMALL_16,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
    },
    rawContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginHorizontal: wp('2%'),
    },
    marginContainer: {
      marginHorizontal: wp('2%'),
    },
    calenderContainer: {
      width: wp('92%'),
      paddingBottom: 10,
      paddingTop: 10,
      alignSelf: 'center',
      backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      borderWidth: 2,
      //borderColor:theme.PRIMARY_BORDER_COLOR
    },
    calenderInputContainer1: {
      borderBottomWidth: 0.6,
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingRight: wp('2%'),
      height: Platform.OS === 'ios' ? hp('3%') : hp('5%'),
    },
    calenderInputContainer: {
      width: wp('90%'),
      alignSelf: 'center',
      marginTop: hp('4%'),
    },
    inputStyle: {
      borderBottomWidth: 0.6,
      borderColor: theme.themeColor,
      color: themeColor,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      paddingRight: wp('20%'),
      // paddingLeft:Platform.OS === 'ios' ? wp('1%'): 0,
      paddingBottom: Platform.OS === 'ios' ? 5 : 3,
    },
    inputParagraphContainer: {
      width: wp('90%'),
      alignSelf: 'center',
      marginTop: hp('1%'),
    },
    inputParagraphText: {
      color: theme.SECONDARY_TEXT_COLOR,
      opacity: 0.6,
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },















    container: {
      backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      padding: 16,
    },
    dropdown: {
      height: 50,
      // borderColor: 'gray',
      borderWidth: 0.5,
      borderRadius: 8,
      paddingHorizontal: 8,
      backgroundColor:theme.TERTIARY_BACKGROUND_COLOR,
      
     
    },
    icon: {
      marginRight: 5,
    },
    label: {
      position: 'absolute',
      // backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      left: 22,
      top: 8,
      zIndex: 999,
      paddingHorizontal: 8,
      fontSize: 15,
    },
    placeholderStyle: {
      fontSize: 15,
      color: theme.SECONDARY_TEXT_COLOR,
    },
    selectedTextStyle: {
      fontSize: 15,
      color: theme.SECONDARY_TEXT_COLOR,
    },
    iconStyle: {
      width: 20,
      height: 20,
    },
    inputSearchStyle: {
      height: 40,
      fontSize: 15,
    },
    itemTextStyle:{
      color: theme.SECONDARY_TEXT_COLOR,
    },
    dropDownContainerStyle: {
      paddingHorizontal: '1%',
       color: theme.SECONDARY_TEXT_COLOR,
       backgroundColor:theme.TERTIARY_BACKGROUND_COLOR,
       borderColor: theme.TERTIARY_BACKGROUND_COLOR,
    },

   
  });
