import { StyleSheet, Dimensions } from "react-native";
import { FONT_SIZE_HEADING, FONT_SIZE_STANDARD_SMALL, FONT_SIZE_SMALL, FONT_SIZE_EXTRA_SMALL } from 'resources/styles/typography';
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { PINK, GREY_EXTRA_DARK_1, WHITE_DARK } from "resources/styles/colours";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export const getStyles = (theme) => StyleSheet.create({
    activityIndicator: {
      marginTop: '5%'
    },
    container: {
      flex: 1,
      justifyContent: 'center',
    },
    mainContainer: {
      width: '100%',
      height: '100%',
      paddingVertical: '1%'
    },
    mainView: {
      height: '90%',
    },
    accordion: {
      width: '100%',
    },
    sectionHeader: {
      // padding: '3%',
      // flexDirection: 'row',
      // marginTop:10,
      // borderBottomWidth: 0,
      // width:'100%',
      // alignSelf:'center'
     // width:wp('100%')
      backgroundColor:GREY_EXTRA_DARK_1,
      marginTop:hp('2%')
    },
    sectionHeaderInner: {
    
      width:wp('93%'),
      flexDirection:'row',
      alignSelf:'center',
      padding: '3%',      
    },
    sectionHeaderTitleText: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      fontSize:FONT_SIZE_SMALL
    },
    sectionHeaderAmountText: {
      fontSize: FONT_SIZE_STANDARD_SMALL,
      color: theme.RED_MARS,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    sectionHeaderTitleText2:{
      fontSize: FONT_SIZE_EXTRA_SMALL,
      color: PINK,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      marginTop:hp('1%')
    },
    // sectionHeaderAmountText: {
    //   fontSize: FONT_SIZE_EXTRA_SMALL,
    //   color: PINK,
    //   fontFamily: FONT_FAMILY_NETTO_PRO,
    //  // position:'absolute',
    //   // top:40,
    //   // left:20
    // },
    sectionHeaderIcon: {
      alignSelf: 'center',
      position: 'absolute',
      right: 1,
    },
    sectionContent: {
    },
    statusView: {
      backgroundColor:'#141414',
      paddingBottom:hp('2%')
    },
    selectedLabelStyle: {
      color: theme.SECONDARY_TEXT_COLOR, 
      backgroundColor: 'transparent'
    },
    explanationTextView: {
      borderColor: theme.PRIMARY_BORDER_COLOR,
      padding:10,
      width:'99%',
      alignSelf:'center'
    },
    explanationText: {
      textAlign: 'justify',
      color: 'grey',
      fontSize: FONT_SIZE_SMALL,
      paddingBottom: '1%',
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    textHeader: {
      fontSize: FONT_SIZE_STANDARD_SMALL,
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    sliderView: {
      borderColor: theme.PRIMARY_BACKGROUND_COLOR,
      borderLeftWidth: 0.5,
      borderRightWidth: 0.5,
      width: '95%',
      alignSelf: 'center',
      backgroundColor: GREY_EXTRA_DARK_1,
      paddingTop:10,
      paddingLeft:5,
      paddingRight:5,
      paddingBottom:10,
      borderRadius:10,
      marginTop:10
    },
    sliderStyle: {
      alignSelf: 'center',
      width: '80%'
    },
    sliderFooterText: {
      fontSize: FONT_SIZE_STANDARD_SMALL,
      color: theme.RED_MARS,
      marginTop: '1%',
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    sliderThumbStyle: {
      borderRadius: 100,
      borderColor:WHITE_DARK,
      borderWidth:2,
      width: Dimensions.get("window").height / 40,
      height: Dimensions.get("window").height / 40,
    },
    statusViewIncome: {
      flex: 1,
      width: '100%',
      justifyContent: 'center'
    },
    assetView: {
    },
    assetTitleTextInputView: {
      flex: 2.2,
      //marginVertical: '4%',
      marginRight: '1%',
      fontSize: FONT_SIZE_EXTRA_SMALL,
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      marginLeft:5 , 
      opacity:0.6
      //height: Dimensions.get("window").height / 20,
    },
    assetValueTextInputView: {
      flex: 1,
      textAlign: 'right',
      alignSelf: 'center',
      paddingHorizontal: '2%',
      //marginTop: '1.8%',
      marginBottom: '1%',
      color: PINK,
      height: Dimensions.get("window").height / 15,
      borderBottomWidth:1,
      borderColor:theme.TERTIARY_TEXT_COLOR,
      marginRight:10
    },
    addAssetButton: {
      width: '94%',
      backgroundColor: PINK,
      padding: '3%',
      alignSelf:'center',
      marginTop:hp('1%'),
      borderRadius:wp('2%'),
      height:hp('8%'),
      justifyContent:'center'
    },
    addAssetButtonText: {
      alignSelf: 'center',
      fontSize: FONT_SIZE_SMALL,
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    assetBodyView: {
      borderColor: '#595959',
      marginHorizontal: '1%',
      paddingHorizontal: '1%',
      borderBottomLeftRadius: 5,
      borderBottomRightRadius: 5,
      borderWidth: 1,
      width:'94%',
      alignSelf:'center',
      borderTopWidth: 0,
      height: Dimensions.get("window").height / 10,
      marginBottom: '1%',
    },

    assetContentView: {
      flexDirection: 'row',
    },
    removeAssetButton: {
      backgroundColor: theme.TERTIARY_TEXT_COLOR,
      alignSelf: 'center',
      padding: '2%',
      //borderRadius: 10,
      //backgroundColor:'red',
      width:'94%',
      borderBottomRightRadius:10,
      borderBottomLeftRadius:10,
      position:'relative',
      top:-6,
      borderWidth:1.8,
      borderColor:'#595959'
    },
    removeAssetButton: {
      backgroundColor: theme.TERTIARY_TEXT_COLOR,
      alignSelf: 'center',
      padding: '2%',
      //borderRadius: 10,
      //backgroundColor:'red',
      width:'94%',
      borderBottomRightRadius:10,
      borderBottomLeftRadius:10,
      position:'relative',
      top:-6,
      borderWidth:1.8,
      borderColor:'#595959'
    },
    removeAssetButtonText: {
      textAlign: 'center',
      fontSize: FONT_SIZE_EXTRA_SMALL,
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      
    },
    dropDownPickerView: {
      zIndex: 10,
    },
    dropDownStyle: {
      borderColor: '#595959',
      borderWidth: 1,
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0,
      width:'96%',
      alignSelf:'center',
      backgroundColor:'#333333'
    },
    dropDownDropDownStyle: {
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
      borderWidth: 0,
      borderRadius: 0,
      alignSelf: 'center'
    },
    dropDownContainerStyle: {
      paddingHorizontal: '1%',
      color: theme.SECONDARY_TEXT_COLOR,
    },
    dropDownContainerBoxStyle:{
      backgroundColor:'#000000',
      width: '97%',
      alignSelf:'center',
      
    },
    dropDownItem: {
      justifyContent: 'flex-start',
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderBottomWidth: 0.5,
    },
    selectedDropDownItemText: {
      fontSize: FONT_SIZE_SMALL,
      color: theme.SECONDARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    unselectedDropDownItemText: {
      fontSize: FONT_SIZE_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
    continueButton: {
      alignSelf: 'center',
      marginVertical: '8%',
      width: '93%',
      borderRadius: 10,
      backgroundColor: theme.PRIMARY_TEXT_COLOR
    },
    continueButtonText: {
      paddingVertical: '2%',
      textAlign: 'center',
      color: theme.PRIMARY_BACKGROUND_COLOR,
      fontSize: FONT_SIZE_HEADING,
      fontFamily: FONT_FAMILY_NETTO_PRO
    },
  });