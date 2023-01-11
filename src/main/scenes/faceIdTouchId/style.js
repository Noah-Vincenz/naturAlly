import { Platform, StyleSheet } from "react-native";
import {
    FONT_SIZE_EXTRA_SMALL,
    FONT_SIZE_STANDARD_LARGE,
    FONT_SIZE_SMALL,
    BORDER_RADIUS_1
} from "resources/styles/typography";
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily.js";

export const getStyles = (theme, themeColor) =>
    StyleSheet.create({
        safeArea: {
            flex: 1,
        },
        logoImageContainer: {
            marginTop: hp('6%')
        },
        fogotPassContainer: {
            marginTop: wp("5%"),
        },
        forgotPassText: {
            textAlign: "right",
            fontSize: FONT_SIZE_SMALL,
            color: theme.TERTIARY_TEXT_COLOR,
            fontFamily: FONT_FAMILY_NETTO_PRO,
        },
        inputStyle: {
            borderBottomWidth: 0.6,
            // borderColor: theme.PRIMARY_TEXT_COLOR,
            fontFamily: FONT_FAMILY_NETTO_PRO,
            paddingRight: wp("20%"),
            //paddingLeft: Platform.OS === "ios" ? wp("1%") : wp('1%'),
            paddingBottom: Platform.OS === "ios" ? 5 : 3,
            color: themeColor,
        },
        imageLogo: {
            width: wp("25%"),
            height: wp("25%"),
            alignSelf: "center",
            marginTop: hp("5%"),
        },
        logoTextOne: {
            color: theme.PRIMARY_TEXT_COLOR,
            textAlign: "center",
            marginTop: hp("4%"),
            fontSize: FONT_SIZE_STANDARD_LARGE,
            fontFamily: FONT_FAMILY_NETTO_PRO,
        },
        logoTextTwo: {
            color: theme.SECONDARY_TEXT_COLOR,
            opacity: 0.6,
            textAlign: "center",
            marginTop: hp("1%"),
            fontSize: FONT_SIZE_SMALL,
            fontFamily: FONT_FAMILY_NETTO_PRO,
        },
        formContainer: {
            width: wp("90%"),
            alignSelf: "center",
            marginTop: hp("4%"),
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
            marginTop: hp("4%"),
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
        quesText: {
            color: theme.PRIMARY_TEXT_COLOR,
            textAlign: "center",
            marginTop: hp("4%"),
            fontSize: FONT_SIZE_SMALL,
            fontFamily: FONT_FAMILY_NETTO_PRO,
        },
        questioContainer: {
            marginHorizontal: wp('12%')
        },
        radiobtnGroup: {
            alignItems: 'flex-start',
            paddingVertical: hp('2%'),
            marginLeft: wp(2)
        },
        radiobtnContainer: {
            backgroundColor: theme.TERTIARY_ACKGROUND_COLOR,
            borderRadius: BORDER_RADIUS_1,
            // alignItems: 'center',
            width: wp('90%'),
            height: 'auto',
            marginTop: hp('2%'),
        },
        radiobtnInnerContainer: {
            backgroundColor: theme.TERTIARY_ACKGROUND_COLOR,
            borderRadius: BORDER_RADIUS_1,
            width: wp('80%'),
            height: 'auto',
        },
    });
