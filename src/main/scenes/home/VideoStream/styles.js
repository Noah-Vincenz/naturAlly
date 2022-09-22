import {
    StyleSheet,
    Platform,
} from "react-native";
import {
    FONT_SIZE_SMALL,
    FONT_SIZE_STANDARD_SMALL
} from "resources/styles/typography";
import {
    WHITE_DARK,
    WHITE,
    GREY_DARK,
    GREY_EXTRA_DARK_1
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
            //flexDirection:'row',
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
            fontFamily: 'nettoPro',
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
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            height: '100%',
            width: '100%',
        },
        bottomContainer: {
            width: '100%',
            height: '18%'
        },
        bottomVideoTextContainer: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: 10,
            marginTop: 10
        },
        videoTitleText: {
            color: theme.PRIMARY_TEXT_COLOR,
            fontFamily: FONT_FAMILY_NETTO_PRO,
            fontSize: FONT_SIZE_STANDARD_SMALL
        },
        videoViewDateText: {
            color: theme.SECONDARY_TEXT_COLOR,
            fontFamily: FONT_FAMILY_NETTO_PRO,
            fontSize: FONT_SIZE_SMALL,
            marginTop: 8
        },
        likeDislikeContainer: {
            flexDirection: 'row',
            marginTop: 10
        },
        likeDislikeInnerContainer: {
            flexDirection: "row",
            justifyContent: 'space-evenly',
            minWidth: '50%',
            alignItems: 'center'
        },
        videoShareContainer: {
            flexDirection: "row",
            width: '50%',
            alignItems: 'center'
        },
        videoShareImage: {
            width: 40,
            height: 20,
            marginVertical: 5
        },
        videoShareText: {
            color: theme.PRIMARY_TEXT_COLOR,
            marginLeft: 20
        },
        recomendationContainer: {
            flex: 1,
            marginTop: wp('1%')
        },
        recomendationText: {
            color: WHITE,
            fontSize: 25
        },
        recommendationsData: {
            paddingBottom: wp('5%')
        },
        likeDislikeText: {
            color: WHITE
        }
    });