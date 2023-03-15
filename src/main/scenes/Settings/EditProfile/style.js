



import { StyleSheet, Platform } from "react-native";
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
    FONT_SIZE_SMALL,
    FONT_SIZE_EXTRA_SMALL,
} from "resources/styles/typography";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";

export const getStyles = (theme, themeColor, newWidth) =>
    StyleSheet.create({
        safeArea: {
            flex: 1,
        },
        logoImageContainer: {
            marginTop: hp('2%')
        },
        inputStyle: {
            borderBottomWidth: 0.6,
            borderColor: theme.PRIMARY_TEXT_COLOR,
            fontFamily: FONT_FAMILY_NETTO_PRO,
            paddingBottom: Platform.OS === "ios" ? 5 : 3,
            color: themeColor,
        },
        inputStyle2: {
            borderBottomWidth: 0.6,
            borderColor: theme.PRIMARY_TEXT_COLOR,
            fontFamily: FONT_FAMILY_NETTO_PRO,
            paddingBottom: Platform.OS === "ios" ? 5 : 3,
            color: themeColor,
        },
        imageLogo: {
            width: wp("25%"),
            height: wp("25%"),
            alignSelf: "center",
            marginTop: hp("5%"),
        },
        formContainer: {
            width: wp("90%"),
            alignSelf: "center",
            marginTop: hp("1%"),
        },
        inputLabelText: {
            fontSize: FONT_SIZE_EXTRA_SMALL,
            color: theme.TERTIARY_TEXT_COLOR,
        },
        inputFieldContainer: {
            marginTop: hp("1%"),
        },
        separator: {
            marginTop: hp("10%"),
        },
        iconBtn: {
            width: wp("20%"),
            height: wp("20%"),
            alignSelf: "center",
            marginTop: hp("5%"),
        },
        bottomLinkContainer: {
            marginTop: hp("1%"),
            alignSelf: "center",
        },
        bottomLinkText: {
            color: theme.TERTIARY_TEXT_COLOR,
            textAlign: "center",
            fontFamily: FONT_FAMILY_NETTO_PRO,
            fontSize: FONT_SIZE_SMALL,
        },
        imageIcon: {
            width: wp("20%"),
            height: wp("20%"),
        },
        noTextContainerStyle: {
            backgroundColor: 'black',
            borderBottomColor: theme.SECONDARY_BACKGROUND_COLOR,
            borderBottomWidth: 1
        },
        textContainerStyle: {
            backgroundColor: 'black',
            borderColor: themeColor,
            borderBottomWidth: 1
        },
        codeTextStyle: {
            fontFamily: FONT_FAMILY_NETTO_PRO,
            color: theme.PRIMARY_BORDER_COLOR
        },
        containerStyle: {
            width: wp('90%')
        },
        textInputProps: {
            placeholderTextColor: theme.PRIMARY_BORDER_COLOR
        },
        textInputStyle: {
            color: themeColor,
            fontFamily: FONT_FAMILY_NETTO_PRO,
        },
        countryPickerButtonStyle: {
            // top: Platform.OS === 'ios' ? wp('7.6%') : wp('5.7%'),
            // top: Platform.OS === 'android' ? wp('8.7%') : wp('5.7%'),
            minWidth: wp('12%'),
            paddingHorizontal: wp('1.2%'),
            paddingBottom: Platform.OS === 'ios' ? 3 : 5
        },
        countrySelected: {
            borderBottomColor: themeColor,
            borderBottomWidth: 0.6
        },
        countryNotSelected: {
            borderBottomColor: theme.PRIMARY_BORDER_COLOR,
            borderBottomWidth: 0.6
        },
        secondContainer: {
            flexDirection: 'row',
            alignItems: "flex-start",

        },
        phoneInputIos: {
            width: newWidth ? wp('76.9') : wp('78%'),
            paddingLeft: wp('3%')
        },
        phoneInputAndroid: {
            width: newWidth ? wp('77.5') : wp('78%'),
            paddingLeft: wp('3%')
        },
        imageStyle: {
            left: wp('71%')
        },


        editprofile: {
            flexDirection: 'row',
             justifyContent:'space-between',

            marginTop: 10
        },
        editbutton: {

        },
        formContainer: {
            margin: 10
        },

        // edittext: {
        //     color: "white",
        //     textAlign: 'center',
        //     alignContent: 'center',
        //     alignItems: 'center',
        //     position: 'relative',
        //     left: 90,
        //     paddingTop: 10

        // },
        button:{
            marginTop:2,
            marginLeft:5
         },
        edittext: {
            color: "white",
            textAlign: 'center',
            alignContent: 'center',
            alignItems: 'center',
              position: 'relative',
              left: -160,
            marginTop: 10

        },





        inputFieldContainer2: {
            marginTop: hp("1%"),
            paddingTop: 20,
            borderBottomWidth: 6,
            borderColor: theme.PRIMARY_TEXT_COLOR,
        },



    });
