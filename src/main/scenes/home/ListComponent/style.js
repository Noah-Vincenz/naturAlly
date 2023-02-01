import { StyleSheet } from "react-native";
import {
    FONT_SIZE_SMALL,
    FONT_SIZE_STANDARD_SMALL
} from "resources/styles/typography";
import {
    GREY_DARK,
    BLACK
} from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import {
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
export const getStyles = (theme) =>
    StyleSheet.create({
        topicSuggestionContainer: {
            flex: 1
        },
        selectedBackground: {
            backgroundColor: theme.PRIMARY_TEXT_COLOR
        },
        unSelectedBackground: {
            backgroundColor: theme.TERTIARY_BACKGROUND_COLOR
        },
        topicSuggestionInnerContainer: {
            paddingVertical: 10,
            paddingHorizontal: wp('5%'),
            marginHorizontal: 5,
            borderRadius: 24
        },
        topicSuggestionText: {
            fontFamily: FONT_FAMILY_NETTO_PRO,
            fontSize: FONT_SIZE_STANDARD_SMALL
        },
        selectedText: {
            color: BLACK
        },
        unSelectedText: {
            color: theme.PRIMARY_TEXT_COLOR
        },
        videoListContainer: {
            flexDirection: 'row',
            marginTop: wp('8%'),
            marginLeft: wp('3%'),
            justifyContent: 'space-evenly'
        },
        button1: {
            flexDirection: 'row'
        },
        button2: {
            margin: wp('2%')
        },

        //// EventList styling
        eventsListContainer: {
            marginTop: '5%',
            width: '100%',
            borderWidth: 1,
            justifyContent: 'center',
            alignItems: 'center',
        },
        eventThumbnail: {
            width: wp('95%'),
            height: wp('40%'),
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16
        },
        textQrContainer: {
            width: '95%',
            height: wp('30%'),
            backgroundColor: GREY_DARK, /// currently Lineargradient having propblem so using this color for now
            borderBottomLeftRadius: 16,
            borderBottomRightRadius: 16
        },
        eventsTextContainer: {
            width: '70%',
            paddingLeft: 20,
            top: 5
        },
        eventDateText: {
            color: theme.SECONDARY_TEXT_COLOR,
            fontFamily: FONT_FAMILY_NETTO_PRO,
            fontSize: FONT_SIZE_SMALL,
            marginTop: wp('2%'),
            marginVertical: 10
        },
        eventTitleText: {
            color: theme.PRIMARY_TEXT_COLOR,
            fontFamily: FONT_FAMILY_NETTO_PRO,
            fontSize: FONT_SIZE_STANDARD_SMALL
        },
        eventQrImageContainer: {
            width: '30%',
            justifyContent: 'center',
            flexWrap: 'wrap'
        },
        evnetQrImage: {
            width: '80%',
            height: '80%',
            resizeMode: 'contain'
        },
        videoImage: {
            width: wp('45%'),
            // height: wp('30%')
            height: 100
        },
        videoListTextContainer: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: 'flex-end',
            alignItems: 'flex-end'
        },
        videoListInnerTextContainer: {
            width: 45,
            height: 30,
            backgroundColor: 'rgba(255, 255, 255, 0.7)',
            justifyContent: 'center',
            alignItems: 'center',
            marginVertical: 8,
            marginHorizontal: 8,
            borderRadius: 5,
            zIndex: 0
        },
        videoTimer: {
            color: 'black',
            textAlign: 'center'
        },
        videoTitle: {
            color: theme.PRIMARY_TEXT_COLOR,
            fontFamily: FONT_FAMILY_NETTO_PRO,
            fontSize: FONT_SIZE_SMALL
        },
        videoChannel: {
            color: theme.SECONDARY_TEXT_COLOR,
            fontFamily: FONT_FAMILY_NETTO_PRO,
            fontSize: FONT_SIZE_SMALL,
            marginTop: wp('2%')
        },
        videoViews: {
            color: theme.SECONDARY_TEXT_COLOR,
            fontFamily: FONT_FAMILY_NETTO_PRO,
            fontSize: FONT_SIZE_SMALL,
            marginTop: wp('2%')
        },
        videoTrippleDotIcon: {
            backgroundColor: theme.PRIMARY_BACKGROUND_COLOR
        },
        videoDescriptionContainer: {
            width: '47%',
            marginLeft: wp('5%')
        }
    });