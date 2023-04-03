import { StyleSheet } from "react-native";
import {
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL_2
} from "resources/styles/typography";
import {
  WHITE_DARK,
  PRIMARY_ORANGE_DARK,
  GREY_DARK,
  GREY_EXTRA_DARK_1
} from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

export const getStyles = (theme) =>
    StyleSheet.create({
        SafeArea: {
            flex: 1,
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
        channelContainer: {
            backgroundColor: theme.ORANGE,
            height: hp('8%'),
            justifyContent: 'center',
            borderRadius: 10,
        },
        channelText: {
            textAlign: 'center',
            color: WHITE_DARK,
            fontFamily: 'nettoPro',
            fontSize: FONT_SIZE_SMALL
        },
        eventContainer: {
            backgroundColor: theme.ORANGE,
            marginTop: hp('1.5%'),
            height: hp('8%'),
            justifyContent: 'center',
            borderRadius: 10,
        },
        eventText: {
            textAlign: 'center',
            color: theme.WHITE_DARK,
            fontFamily: 'nettoPro',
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
        innerCardContainer: {
            flexDirection: 'row',
            backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
            padding: wp('3%'),
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10
        },
        imageContainer: {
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
        innerCardContainerTwo: {
            padding: wp('3%')
        },
        textContainer1: {
            color: theme.PRIMARY_TEXT_COLOR,
            fontSize: FONT_SIZE_EXTRA_SMALL,
            fontFamily: FONT_FAMILY_NETTO_PRO,
            opacity: 0.6
        },
        textContainer2: {
            color: theme.ORANGE,
            fontFamily: FONT_FAMILY_NETTO_PRO,
            fontSize: FONT_SIZE_EXTRA_SMALL_2
        },
        textContainer3: {
            color: theme.ORANGE,
            fontFamily: FONT_FAMILY_NETTO_PRO,
            fontSize: FONT_SIZE_EXTRA_SMALL_2
        },
        lineContainer1: {
            color: theme.PRIMARY_TEXT_COLOR,
            fontSize: FONT_SIZE_EXTRA_SMALL_2,
            opacity: 0.8
        },
        specialText:{
            color: theme.ORANGE
        },
        lineContainer2: {
            // color: PRIMARY_ORANGE_DARK,
            // textDecorationLine: 'underline'
        }
    });