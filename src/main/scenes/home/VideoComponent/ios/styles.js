import {
    StyleSheet,
    Platform,
} from "react-native";
import {
    FONT_SIZE_SMALL,
} from "resources/styles/typography";
import {
    WHITE_DARK,
    GREY_DARK,
    GREY_EXTRA_DARK_1,
    BG_BLACK_OPACITY
} from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp
} from 'react-native-responsive-screen';
export const getStyles = (theme) =>
    StyleSheet.create({
        SafeArea: {
            flex: 1,
        },
        HeaderContainer: {
            marginTop: Platform.OS === 'ios' ? hp('8%') : hp('3%'),
            width: wp('90%'),
            alignSelf: 'center'
        },
        TextAreaContainer: {
            marginTop: hp('3%'),
            width: wp('90%'),
            alignSelf: 'center'
        },
        TextArea: {
            borderWidth: 1,
            borderColor: GREY_DARK,
            color: theme.PRIMARY_TEXT_COLOR,
            borderRadius: 10,
            height: hp('15%'),
            paddingLeft: 10
        },
        buttonToggleContainer: {
            width: wp('90%'),
            marginTop: hp('3%'),
            alignSelf: 'center'
        },
        CHANNELContainer: {
            backgroundColor: theme.ORANGE,
            height: hp('8%'),
            justifyContent: 'center',
            borderRadius: 10,
        },
        CHANNELText: {
            textAlign: 'center',
            color: WHITE_DARK,
            fontFamily: FONT_FAMILY_NETTO_PRO,
            fontSize: FONT_SIZE_SMALL
        },
        EVENTContainer: {
            backgroundColor: theme.ORANGE,
            // width:wp('45%'),
            marginTop: hp('1.5%'),
            height: hp('8%'),
            justifyContent: 'center',
            borderRadius: 10,
        },
        EVENTText: {
            textAlign: 'center',
            color: theme.PRIMARY_TEXT_COLOR,
            fontFamily: FONT_FAMILY_NETTO_PRO,
            fontSize: FONT_SIZE_SMALL
        },
        cardContainer: {
            marginTop: hp('3%'),
            width: wp('90%'),
            borderWidth: 1,
            borderColor: GREY_DARK,
            alignSelf: 'center',
            borderRadius: 10
        },
        InnerCardContainer: {
            flexDirection: 'row',
            backgroundColor: GREY_EXTRA_DARK_1,
            padding: wp('3%'),
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10
        },
        ImageContainer: {
            justifyContent: 'center'
        },
        image: {
            width: wp('8%'),
            height: wp('8%')
        },
        sideContentContainer: {
            justifyContent: 'center'
        },
        sideInnerContainer: {
            marginLeft: wp('3%')
        },
        InnerCardContainerTwo: {
            padding: wp('3%')
        },
        backgroundVideo: {
            ...StyleSheet.absoluteFill
        },
        touchContainer: {
            marginTop: wp('3%'),
            height: '100%',
            width: '100%',
            backgroundColor: BG_BLACK_OPACITY,
        },
        videoFunctionContainer: {
            flex: 1,
            width: '100%',
            backgroundColor: BG_BLACK_OPACITY,
            flexDirection: 'row',
            justifyContent: 'space-evenly',
            alignItems: 'center',
            zIndex: 1
        },
        fullScreenContainer: {
            flexDirection: 'row-reverse',
            backgroundColor: BG_BLACK_OPACITY
        }
    });