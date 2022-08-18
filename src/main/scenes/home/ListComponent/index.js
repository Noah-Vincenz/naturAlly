import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import {
    FONT_SIZE_EXTRA_SMALL,
    FONT_SIZE_SMALL,
    FONT_SIZE_EXTRA_SMALL_2,
    FONT_SIZE_STANDARD_SMALL
} from "resources/styles/typography";
import {
    WHITE_DARK,
    PRIMARY_ORANGE_DARK,
    GREY_DARK,
    GREY_EXTRA_DARK_1
} from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp
} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/dist/MaterialCommunityIcons';


export const VideoList = ({ item, onPress }) => {
    const theme = useSelector((state) => state.ThemeReducer.theme);
    const { t } = useTranslation();
    const styles = getStyles(theme);
    return (
        <View style={styles.videoListContainer}>
            <TouchableOpacity style={styles.button1} onPress={() => onPress()}>
                <View>
                    <Image style={{ width: wp('45%'), height: wp('30%') }} source={item.thumbnail} />
                    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'flex-end', alignItems: 'flex-end' }}>
                        <View style={{ width: 45, height: 30, backgroundColor: 'rgba(255, 255, 255, 0.7)', justifyContent: 'center', alignItems: 'center', marginVertical: 8, marginHorizontal: 8, borderRadius: 5, zIndex: 0 }}>
                            <Text style={{ color: 'black', textAlign: 'center' }}>1:14</Text>
                        </View>
                    </View>
                </View>
                <View style={{ width: '47%', marginLeft: wp('5%') }}>
                    <Text style={{ color: theme.PRIMARY_TEXT_COLOR, fontFamily: FONT_FAMILY_NETTO_PRO, fontSize: FONT_SIZE_SMALL }}>{item.title}</Text>
                    <Text style={{ color: theme.SECONDARY_TEXT_COLOR, fontFamily: FONT_FAMILY_NETTO_PRO, fontSize: FONT_SIZE_SMALL, marginTop: wp('2%') }}>{item.channelName}</Text>
                    <Text style={{ color: theme.SECONDARY_TEXT_COLOR, fontFamily: FONT_FAMILY_NETTO_PRO, fontSize: FONT_SIZE_SMALL, marginTop: wp('2%') }}>{item.viewsCount} views</Text>
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button2}>
                <Icon
                    name='dots-vertical'
                    color={theme.PRIMARY_TEXT_COLOR}
                    size={FONT_SIZE_STANDARD_SMALL}
                    style={{ backgroundColor: theme.PRIMARY_BACKGROUND_COLOR }}
                />
            </TouchableOpacity>
        </View>
    )
}

export const TopicSuggestion = ({ item, selected, onPress }) => {
    const theme = useSelector((state) => state.ThemeReducer.theme);
    const { t } = useTranslation();
    const styles = getStyles(theme);
    return (
        <View style={styles.topicSuggestionContainer}>
            <TouchableOpacity onPress={() => onPress(item.id)}>
                <View style={[
                    selected === item.id ?
                        styles.selectedBackground : styles.unSelectedBackground,
                    styles.topicSuggestionInnerContainer
                ]}
                >
                    <Text style={[
                        styles.topicSuggestionText,
                        selected === item.id ?
                            styles.selectedText : styles.unSelectedText,
                    ]}>{item.value}</Text>
                </View>
            </TouchableOpacity>
        </View>
    )
}

export const EventsList = ({ item }) => {
    const theme = useSelector((state) => state.ThemeReducer.theme);
    const { t } = useTranslation();
    const styles = getStyles(theme);
    return (
        <View style={styles.eventsListContainer}>
            <View>
                <Image style={styles.eventThumbnail} source={item.thumbnail} />
            </View>
            <View style={[styles.button1, styles.textQrContainer]}
            >
                <View style={styles.eventsTextContainer}>
                    <Text style={styles.eventDateText}>{item.date}</Text>
                    <Text style={styles.eventTitleText}>{item.title}</Text>
                </View>
                <View style={styles.eventQrImageContainer}>
                    <Image style={styles.evnetQrImage} source={item.qrcode} />
                </View>
            </View>

        </View>
    )
}

const getStyles = (theme) =>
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
            color: 'black'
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
            backgroundColor: '#383838',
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
        }
    });