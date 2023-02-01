import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import {
    FONT_SIZE_STANDARD_SMALL
} from "resources/styles/typography";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import Icon from 'react-native-vector-icons/dist/MaterialCommunityIcons';
import { getStyles } from "./style";


export const VideoList = ({ item, onPress, }) => {
    console.log("vedieeeeoooitem-----------", item)
    console.log("viere-----------", item.id?.videoId, item)
    const theme = useSelector((state) => state.ThemeReducer.theme);
    const styles = getStyles(theme);
    return (
        item && item?.snippet && <View style={styles.videoListContainer}>

            <TouchableOpacity style={styles.button1} onPress={() => onPress()}>
                <View>
                    <Image style={styles.videoImage} source={{ uri: `https://i.ytimg.com/vi/${item?.id?.videoId}/hqdefault.jpg` }} />
                    <View style={styles.videoListTextContainer}>
                        <View style={styles.videoListInnerTextContainer}>
                            <Text style={styles.videoTimer}>{item?.snippet?.publishTime}</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.videoDescriptionContainer}>
                    <Text style={styles.videoTitle}>{item.snippet.title}</Text>
                    <Text style={styles.videoChannel}>{item.snippet.channelTitle}</Text>
                    <Text style={styles.videoViews}> views</Text>
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button2}>
                <Icon
                    name='dots-vertical'
                    color={theme.PRIMARY_TEXT_COLOR}
                    size={FONT_SIZE_STANDARD_SMALL}
                    style={styles.videoTrippleDotIcon}
                />
            </TouchableOpacity>
        </View>
    )
}

export const TopicSuggestion = ({ item, selected, onPress }) => {
    const theme = useSelector((state) => state.ThemeReducer.theme);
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

